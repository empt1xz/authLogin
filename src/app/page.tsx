'use client'
import Background from '@/app/components/Background/Background';
import ButtonLogin from '@/app/components/ButtonLogin/ButtonLogin'
import { signIn, signOut } from 'next-auth/react';
export default function Home () {

  return (
    <>
    <Background/>
    <div onClick={() => signIn('github', {callbackUrl: '/dashboard'})}>
      <ButtonLogin/>
    

    </div>
    </>
  )
}