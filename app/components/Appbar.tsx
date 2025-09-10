"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export function Appbar() {
  const session = useSession();

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className=" flex justify-between">
        <div className="text-2xl font-bold">Muzi</div>
        <div>

          {!session.data?.user && (
            <button
              className="m-2 px-4 py-2 rounded bg-blue-400 text-lg font-semibold cursor-pointer"
              onClick={() => signIn()}
            >
              SignIn
            </button>
          )}

          {session.data?.user && (
            <button
              className="m-2 px-4 py-2 rounded bg-red-400 text-lg font-semibold cursor-pointer"
              onClick={() => signOut()}
            >
              LogOut
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
