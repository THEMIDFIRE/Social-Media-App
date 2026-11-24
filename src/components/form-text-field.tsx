import type { Control, FieldValues, Path } from 'react-hook-form'

import { Button, FieldError, Input, Label, TextField } from '@heroui/react'
import { useState } from 'react'
import { useController } from 'react-hook-form'

import { Eye, EyeShut } from './icons'

type Props<T extends FieldValues> = {
    control: Control<T>
    name: Path<T>
    label: string
    placeholder?: string
    type?: 'text' | 'email' | 'password'
    autoComplete?: string
}

export function FormTextField<T extends FieldValues>({
    control,
    name,
    label,
    placeholder,
    type = 'text',
    autoComplete,
}: Props<T>) {
    const [visible, setVisible] = useState(false)
    const { field, fieldState, formState: { errors } } = useController({ control, name })
    const isPassword = type === 'password'

    return (
        <TextField
            isRequired
            autoComplete={autoComplete}
            isInvalid={fieldState.invalid}
            name={field.name}
            value={field.value ?? ''}
            onBlur={field.onBlur}
            onChange={field.onChange}
        >
            <Label>{label}</Label>
            <div className='relative'>
                <Input
                    ref={field.ref}
                    className={isPassword ? 'w-full pr-16' : 'w-full'}
                    placeholder={placeholder}
                    type={isPassword && visible ? 'text' : type}
                />
                {isPassword && (
                    <Button
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        className='absolute right-2 top-1/2 -translate-y-1/2 rounded-none px-2 py-1'
                        type='button'
                        variant='ghost'
                        onClick={() => setVisible((v) => !v)}
                    >
                        {visible ? <EyeShut className='text-white' size={20} /> : <Eye className='text-white' size={20} />}
                    </Button>
                )}
            </div>
            {fieldState.invalid && <FieldError>{errors[name]?.message as string}</FieldError>}
        </TextField>
    )
}