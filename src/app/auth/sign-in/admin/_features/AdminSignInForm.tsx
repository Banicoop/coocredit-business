'use client';

import { useActionState, useEffect, useId } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LockKeyhole, Mail, SendHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import Typography from '@/components/primitives/Typography';
import Button from '@/components/primitives/buttons/Button';
import { TextField } from '@/components/primitives/inputs/TextField';
import { adminLogin } from '@/lib/actions/auth.actions';
import { ActionState } from '@/types/types';

const initialState: ActionState = { error: null, success: false };

const AdminSignInForm = () => {
  const router = useRouter();
  const rememberId = useId();
  const [state, formAction, isPending] = useActionState(adminLogin, initialState);

  // Every action call returns a new state object, so depending on `state`
  // fires exactly once per submission (the old deps missed `success`/`message`).
  useEffect(() => {
    if (state.success) {
      toast.success(state.message || 'Login successful');
      router.push('/auth/verify-otp');
    }
  }, [state, router]);

  const hasError = Boolean(state.error);

  return (
    <form action={formAction} className='flex flex-1 flex-col gap-4 justify-center p-8'>
      <Typography variant='h2' font='poppins'>
        Admin Portal
      </Typography>

      <Typography color='primary' className='text-lg' font='poppins'>
        Please enter your credentials to authenticate.
      </Typography>

      <TextField
        startIcon={<Mail size={18} />}
        placeholder='Email address'
        aria-label='Email address'
        name='email'
        type='email'
        className='outline-none w-full'
        autoComplete='email'
        variant='primary'
        error={hasError}
        required
      />

      <TextField
        startIcon={<LockKeyhole size={18} />}
        placeholder='Password'
        aria-label='Password'
        name='password'
        type='password'
        autoComplete='current-password'
        className='outline-none w-full'
        variant='primary'
        // Show the message once (it used to render under both fields AND in a toast).
        desc={state.error ?? ''}
        descClassName='text-xs font-bold'
        error={hasError}
        required
      />

      <Button loading={isPending} disabled={isPending} type='submit' endIcon={<SendHorizontal size={20} />}>
        Sign In to Portal
      </Button>

      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-1'>
          <input id={rememberId} name='remember' type='checkbox' className='cursor-pointer' />
          <label htmlFor={rememberId} className='cursor-pointer'>
            Keep me active
          </label>
        </div>

        <Link href='/auth/forgot-password' className='text-primary font-semibold text-sm uppercase'>
          Forgot password
        </Link>
      </div>

      <Link href='/' className='text-primary font-semibold text-sm capitalize text-center'>
        Back to website
      </Link>
    </form>
  );
};

export default AdminSignInForm;
