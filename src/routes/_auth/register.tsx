import type { DateValue } from '@internationalized/date'

import { Button, DateField, FieldError, Form, I18nProvider, Label, ListBox, Select } from '@heroui/react'
import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute, Link } from '@tanstack/react-router'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { useRegister } from '@/hooks/use-register'
import { getErrorMessage } from '@/api/client'
import { FormTextField } from '@/components/form-text-field'

const schema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
    username: z.string().regex(/^[a-z0-9_]{3,30}$/, { message: 'Username must be between 3 and 30 characters long and can only contain lowercase letters, numbers, and underscores' }),
    email: z.string().email({ message: 'Please enter a valid email address' }),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: 'Use 8+ characters with upper and lower case, a number and a symbol' }),
    rePassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: 'Use 8+ characters with upper and lower case, a number and a symbol' }),
    dateOfBirth: z.custom<DateValue>((value) => value != null, { message: 'Date of Birth is required' }),
    gender: z.enum(['male', 'female'], { error: 'Gender is required' }),
}).refine((data) => data.password === data.rePassword, {
    path: ['rePassword'],
    message: 'Passwords do not match',
})


export const Route = createFileRoute('/_auth/register')({
    component: RegisterPage,
})

function RegisterPage() {
    const { control, handleSubmit, formState: { errors } } = useForm<z.input<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: { name: '', username: '', email: '', password: '', rePassword: '' },
    })

    const { mutate, isPending, error } = useRegister()

    const createUser = (values: z.output<typeof schema>) => mutate({
        ...values,
        dateOfBirth: values.dateOfBirth.toString(),
    })

    return (
        <>
            <Form className='space-y-4.5 my-6' onSubmit={handleSubmit(createUser)}>
                <div className='flex gap-4 *:w-full'>
                    <FormTextField autoComplete='name' control={control} label='Name' name='name' placeholder='Your name' />
                    <FormTextField autoComplete='off' control={control} label='Username' name='username' placeholder='your.handle' />
                </div>
                <FormTextField autoComplete='email' control={control} label='Email' name='email' placeholder='you@example.com' type='email' />
                <FormTextField autoComplete='new-password' control={control} label='Password' name='password' placeholder='At least 8 characters' type='password' />
                <FormTextField autoComplete='new-password' control={control} label='Confirm Password' name='rePassword' placeholder='Repeat password' type='password' />


                <div className='flex gap-4 *:w-full'>
                    {/* Date of Birth */}
                    <Controller control={control} name='dateOfBirth' render={({ field }) => (
                        <I18nProvider locale='en-GB'>
                            <DateField isRequired isInvalid={!!errors.dateOfBirth} name={field.name} value={field.value ?? null}
                                onBlur={field.onBlur} onChange={field.onChange}>
                                <Label>Date of Birth</Label>
                                <DateField.Group>
                                    <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
                                </DateField.Group>
                                <FieldError>{errors.dateOfBirth?.message}</FieldError>
                            </DateField>
                        </I18nProvider>
                    )} />

                    {/* Gender */}
                    <Controller control={control} name='gender' render={({ field, fieldState }) => (
                        <Select
                            isRequired isInvalid={fieldState.invalid}
                            name={field.name}
                            placeholder='Select Gender'
                            value={field.value ?? null}
                            onBlur={field.onBlur}
                            onChange={field.onChange}
                        >
                            <Label>Gender</Label>
                            <Select.Trigger>
                                <Select.Value />
                                <Select.Indicator />
                            </Select.Trigger>
                            <Select.Popover>
                                <ListBox>
                                    <ListBox.Item id='male' textValue='Male'>
                                        Male
                                        <ListBox.ItemIndicator />
                                    </ListBox.Item>
                                    <ListBox.Item id='female' textValue='Female'>
                                        Female
                                        <ListBox.ItemIndicator />
                                    </ListBox.Item>
                                </ListBox>
                            </Select.Popover>
                            <FieldError>{fieldState.error?.message}</FieldError>
                        </Select>

                    )} />
                </div>
                {error && <p className='text-danger-ink text-sm'>{getErrorMessage(error)}</p>}
                <Button className='w-full' isPending={isPending} type='submit'>Create Account</Button>
            </Form>
            <p className='text-center'>Already have an account? <Link className='underline' to='/login'>Sign in</Link></p>
        </>
    )
}
