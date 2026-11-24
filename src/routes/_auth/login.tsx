import { Button, Form } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { FormTextField } from '@/components/form-text-field';
import { useLogin } from '@/hooks/use-login';
import { getErrorMessage } from '@/api/client';

const schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: 'Use 8+ characters with upper and lower case, a number and a symbol' }),
})

export const Route = createFileRoute('/_auth/login')({
  component: LoginPage,
})

function LoginPage() {
  const { control, handleSubmit } = useForm<z.input<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const { mutate, isPending, error } = useLogin()

  const userLogin = (values: z.output<typeof schema>) => mutate(values)

  return (
    <>
      <Form className='space-y-4.5 my-6' onSubmit={handleSubmit(userLogin)}>
        {/* Email */}
        <FormTextField autoComplete='email' control={control} label='Email' name='email' placeholder='you@example.com' type='email' />

        {/* Password */}
        <FormTextField autoComplete='password' control={control} label='Password' name='password' placeholder='At least 8 characters' type='password' />

        {error && <p className='text-danger-ink text-sm'>{getErrorMessage(error)}</p>}
        <Button className='w-full' isPending={isPending} type='submit'>Sign in</Button>
      </Form >
      <p className='text-center'>New here? <Link className='underline' to='/register'>Create an account</Link></p>
    </>
  )
}
