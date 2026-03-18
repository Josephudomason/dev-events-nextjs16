'use client';
import Image from "next/image"
import Link from "next/link"


const NavBar = () => {
  return (
    <header>
      <nav>
        <Link href={'/'} className="logo">
          <Image src="/incons/logo.png"
            alt="logo"
            width={24} height={24} />

          <p>
            DevEvent
          </p>
        </Link>

        <ul>
          <Link href={'/'}>
            Home
          </Link>

          <Link href={'/'}>
            Event
          </Link>


          <Link href={'/'}>
            Create Event
          </Link>
        </ul>
      </nav>
    </header>
  )
}

export default NavBar