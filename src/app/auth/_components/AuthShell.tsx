// Server component: shared hero + footer for every admin auth page.
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import Typography from '@/components/primitives/Typography';
import logo from '@/assets/svgs/logo.svg';

const AuthShell = ({ children }: { children: ReactNode }) => {
  return (
    <main className='p-4 w-full mx-auto my-auto max-w-7xl flex items-center justify-center flex-col flex-1 h-full'>
      <section className='flex flex-col bg-card rounded-2xl overflow-hidden min-h-100 shadow-2xl w-fit'>
        <div className='flex max-w-5xl'>
          <div className='hidden lg:flex flex-1 flex-col gap-2 bg-[#EEF4FF] p-8 h-full'>
            <Image src={logo} alt='CooCredit logo' />
            <Typography variant='h1' className='text-[36px]' font='poppins'>
              Empowering Growth Through Every Transaction.
            </Typography>
            <Typography className='w-1/2'>
              Access the agent terminal to manage portfolios and facilitate financial inclusion in your territory.
            </Typography>
            <Typography
              startIcon={<Shield size={18} className='text-primary' />}
              className='uppercase py-2 px-2.5 bg-card w-fit rounded-sm text-xs font-semibold'
              font='poppins'
            >
              Secure Node Access
            </Typography>
          </div>

          {children}
        </div>

        <div className='flex p-4 items-end justify-end gap-1.5 text-lg font-semibold'>
          <Typography variant='span' as='span' className='font-semibold text-lg' color='primary'>
            New to CooCredit?
          </Typography>
          {/* TODO: point this at your real agent sign-up route */}
          <Link href='/become-an-agent' className='hover:underline'>
            Become an Agent
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AuthShell;
