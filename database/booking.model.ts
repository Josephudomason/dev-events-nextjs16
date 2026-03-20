import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import Event from './event.model';

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/** RFC 5322-inspired regex for email validation */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
      // Index improves query performance when filtering bookings by event
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true, // normalise to lowercase before storing
      validate: {
        validator: (v: string) => EMAIL_REGEX.test(v),
        message: (props: { value: string }) =>
          `"${props.value}" is not a valid email address.`,
      },
    },
  },
  { timestamps: true } // auto-manages createdAt and updatedAt
);

/**
 * Pre-save hook:
 * Verifies that the referenced Event exists before allowing a booking to be
 * persisted. Throws if the event is not found, preventing orphaned bookings.
 */
BookingSchema.pre<IBooking>('save', async function () {
  // Only query the DB when eventId is being set or changed
  if (this.isModified('eventId')) {
    const exists = await Event.exists({ _id: this.eventId });
    if (!exists) {
      throw new Error(
        `Cannot create booking: Event with id "${this.eventId}" does not exist.`
      );
    }
  }
});

// Guard against model re-registration during Next.js hot reloads
const Booking: Model<IBooking> =
  mongoose.models.Booking ?? mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
