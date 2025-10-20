import { auth, signOut, signIn } from '@/auth'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = async() => {
    const session = await auth()

    // console.log(session);

  return (
    <div className="px-5 py-3 bg-white shadow-sm font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href={"/"}>
          <Image src={"/logo.png"} alt="logo" height={30} width={144} />
        </Link>
        <div className="flex items-center gap-5 text-black">
          {session && session.user ? (
            <>
              <Link href={"/startup/create"}>
                <span className="cursor-pointer">Create</span>
              </Link>

              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button className="cursor-pointer" type="submit">
                  Logout
                </button>
              </form>

              <Link href={`/user/`}>
                {/* <span>{session?.user?.name}</span> */}
              <Image
                className="rounded-full cursor-pointer"
                alt="avatar"
                height={30}
                width={30}
                src={`${session?.user?.image}`}
              />
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                "use server";
                await signIn("google");
              }}
            >
              <button className="cursor-pointer" type="submit">
                Signin with Google
              </button>
            </form>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar