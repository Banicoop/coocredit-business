'use client';

import { useActionState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, KeyRound } from 'lucide-react';
import { toast } from 'sonner';
import Typography from '@/components/primitives/Typography';
import Button from '@/components/primitives/buttons/Button';
import { TextField } from '@/components/primitives/inputs/TextField';
import { verifyOTP } from '@/lib/actions/auth.actions';
import { useUserStore } from '@/store/useAuthStore';
import { ActionState, User } from '@/types/types';

const initialState: ActionState = { error: null, success: false };

const VerifyOtpForm = () => {
  const router = useRouter();
  // Selector: only re-render when setUser changes, not on every store update.
  const setUser = useUserStore((s) => s.setUser);

  const [state, formAction, isPending] = useActionState(verifyOTP, initialState);

  // Runs once per submission (each action call returns a new state object).
  // The old deps omitted state.data, setUser and router.
  useEffect(() => {
    if (state.success && state.data) {
      setUser(state.data as User);
      toast.success(state.message || 'Login successful');
      router.replace('/manager');
    }
  }, [state, setUser, router]);

  return (
    <form action={formAction} className='flex flex-1 flex-col gap-4 justify-center p-8'>
      <Typography variant='h2' font='poppins'>
        Two-Factor Authentication
      </Typography>

      <Typography color='primary' className='text-lg' font='poppins'>
        Check your email inbox for a 4-digit OTP and enter it below.
      </Typography>

      <TextField
        startIcon={<KeyRound size={18} />}
        placeholder='4-digit OTP'
        aria-label='4-digit one-time password'
        name='otp'
        // type='number' allows "e", "-", wheel-scrolling and drops leading zeros
        // in some paths; a numeric text input is the right primitive for OTPs.
        type='text'
        inputMode='numeric'
        pattern='[0-9]{4}'
        maxLength={4}
        autoComplete='one-time-code'
        className='outline-none w-full'
        variant='primary'
        desc={state.error ?? ''}
        error={Boolean(state.error)}
        descClassName='text-xs text-destructive font-bold'
        required
      />

      <Button loading={isPending} disabled={isPending} type='submit' endIcon={<ArrowRight size={18} />}>
        Continue
      </Button>

      <div className='flex items-center justify-between'>
        <Link href='/auth/sign-in/admin' className='text-primary font-semibold text-sm uppercase'>
          Back to Sign In
        </Link>
        {/* TODO: wire to a resendOTP action (with a cooldown timer) or remove;
            a permanently disabled button is dead UI. */}
        <Button size='sm' type='button' disabled>
          Resend OTP
        </Button>
      </div>
    </form>
  );
};

export default VerifyOtpForm;
