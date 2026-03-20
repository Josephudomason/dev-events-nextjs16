import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  location: string;
  date: string;
  time: string;
  mode: 'online' | 'offline' | 'hybrid';
  audience: string;
  agenda: string[];
  organizer: string;
  tag: string[];
  createdAt: Date;
  updatedAt: Date;
}

/** Converts a title into a URL-friendly slug (e.g. "My Event!" → "my-event") */
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')  // strip non-alphanumeric chars (except spaces/hyphens)
    .replace(/[\s_]+/g, '-')   // replace whitespace and underscores with hyphens
    .replace(/--+/g, '-')      // collapse consecutive hyphens into one
    .replace(/^-|-$/g, '');    // strip leading/trailing hyphens
}

/**
 * Normalises a date string to ISO 8601 date format (YYYY-MM-DD).
 * Accepts any value parseable by the JS Date constructor.
 */
function normalizeDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) {
    throw new Error(
      `Invalid date: "${dateStr}". Provide a recognisable date string (e.g. "2025-06-15" or "June 15 2025").`
    );
  }
  return parsed.toISOString().split('T')[0]; // → "YYYY-MM-DD"
}

/**
 * Normalises time to HH:MM in 24-hour format.
 * Accepts "HH:MM", "HH:MM:SS", or "H:MM AM/PM" variants.
 */
function normalizeTime(timeStr: string): string {
  // 24-hour format: "14:30" or "14:30:00"
  const match24 = timeStr.trim().match(/^(\d{1,2}):(\d{2})(:\d{2})?$/);
  if (match24) {
    const h = parseInt(match24[1], 10);
    if (h > 23) throw new Error(`Invalid hour "${h}" in time "${timeStr}".`);
    return `${String(h).padStart(2, '0')}:${match24[2]}`;
  }

  // 12-hour format: "2:30 PM" or "2:30PM"
  const match12 = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let h = parseInt(match12[1], 10);
    const m = match12[2];
    const period = match12[3].toUpperCase();
    if (period === 'AM' && h === 12) h = 0;   // midnight edge case
    if (period === 'PM' && h !== 12) h += 12; // convert PM hours
    return `${String(h).padStart(2, '0')}:${m}`;
  }

  throw new Error(
    `Invalid time: "${timeStr}". Use "HH:MM", "HH:MM:SS", or "H:MM AM/PM".`
  );
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true },

    // Populated automatically via pre-save hook; unique index enforced below
    slug: { type: String },

    description: { type: String, required: true },
    overview:    { type: String, required: true },
    image:       { type: String, required: true },
    location:    { type: String, required: true },

    // Stored as normalised strings (YYYY-MM-DD and HH:MM) after the pre-save hook
    date: { type: String, required: true },
    time: { type: String, required: true },

    mode: {
      type: String,
      enum: ['online', 'offline', 'hybrid'],
      required: true,
    },

    audience:  { type: String,   required: true },
    agenda:    { type: [String], required: true },
    organizer: { type: String,   required: true },
    tag:       { type: [String], required: true },
  },
  { timestamps: true } // auto-manages createdAt and updatedAt
);

// Unique index on slug for fast lookups and uniqueness enforcement
EventSchema.index({ slug: 1 }, { unique: true });

/**
 * Pre-save hook:
 *  1. Regenerates slug from title only when title is new/modified.
 *  2. Normalises `date` to YYYY-MM-DD when modified.
 *  3. Normalises `time` to HH:MM (24-hour) when modified.
 */
EventSchema.pre<IEvent>('save', function (this: IEvent, _opts: mongoose.SaveOptions) {
  if (this.isModified('title')) {
    this.slug = generateSlug(this.title);
  }

  if (this.isModified('date')) {
    this.date = normalizeDate(this.date);
  }

  if (this.isModified('time')) {
    this.time = normalizeTime(this.time);
  }

});

// Guard against model re-registration during Next.js hot reloads
const Event: Model<IEvent> =
  mongoose.models.Event ?? mongoose.model<IEvent>('Event', EventSchema);

export default Event;
