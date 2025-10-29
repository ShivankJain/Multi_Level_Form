import { Input } from './ui/input'
import type { AllFormFields, StepFormData } from '@/types';
import type { useForm } from 'react-hook-form';
import { Label } from '@radix-ui/react-label';

const FormField = ({
     id,
     label,
     errors, 
     type = 'text', 
     register, 
     maxLength
    } : {
     id : keyof AllFormFields ; 
     label : string; 
     errors: Record<string, {message ?: string}>; 
     type ?: string ; 
     register : ReturnType<typeof useForm<StepFormData>>['register'] ;
     maxLength ?: number ;}) => {
  return (
    <div className='space-y-2'>
        <Label htmlFor={id}>{label}</Label>
        <Input id={id} type={type} maxLength={maxLength} {...register(id)}/>
        {errors[id] && <p className='text-sm text-destructive'>{errors[id]?.message}</p>}
    </div>
  )
}

export default FormField