import { useMultiStepForm } from '@/hooks/use-multi-step-form'
import type { StepFormData } from '@/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import ProgressSteps from './progress-steps'
import { BillingInfoStep, PersonalInfoStep, ProfessionalInfoStep } from './steps'
import { Button } from './ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const MultiStepForm = () => {

   // CUSTOM HOOK
  const {
    getCurrentStepSchema, 
    goToNextStep, 
    goToPreviousStep, 
    updateFormData, 
    submitForm, 
    resetForm,
    currentStep,
    formData,
    isFirstStep,
    isLastStep,
    isSubmitted,
    steps
    } =  useMultiStepForm();

   // Resolver connects Zod schema to React Hook Form

   const {
          register, 
          handleSubmit, 
          formState : {errors}, 
          trigger, 
          setValue,
          reset} = useForm<StepFormData>({
      resolver : zodResolver(getCurrentStepSchema()),
      mode : 'onChange',
      defaultValues : formData,
   })

   useEffect(()=>{
    reset(formData);
   },[currentStep, formData, reset])

   const onNext = async (data : StepFormData) => {
      //Manual validation check

      const isValid = await trigger();
      if(!isValid) return;
      console.log(data)
;
     const updateData = {...formData, ...data};
     updateFormData(updateData);


      //Merge current step data with all previous data
      if(isLastStep) {
        try {
          submitForm(updateData);
        } catch (error) {
          console.error("Submission failed:", error);
        }
      } else {
        goToNextStep();
      }

    
   }


  return (
    <div className = 'min-h-screen flex items-center justify-center bg-gray-50 p-4'>
        <Card className = "w-full max-w-2xl">
         <CardHeader> 
          <ProgressSteps currentStep = {currentStep} steps = {steps}/>
         </CardHeader>
         <CardContent className='space-y-6'>
          {currentStep === 0 && <PersonalInfoStep register={register} errors={errors}/>}
          {currentStep === 1 && <ProfessionalInfoStep register={register} errors={errors} setValue={setValue}/>}
          {currentStep === 2 && <BillingInfoStep register={register} errors={errors}/>}


          <div className='flex justify-between pt-4'>
            <Button type='button' variant='outline' onClick={goToPreviousStep} disabled={isFirstStep}>
              <ChevronLeft className='mr-1 h-4 w-4'/>
              Previous
            </Button>
            <Button type='button' onClick={handleSubmit(onNext)} className="bg-black hover:bg-black/90 text-white">
             {isLastStep ? 'Submit' : 'Next'}
             {!isLastStep && <ChevronRight className='ml-1 h-4 w-4'/>}
            </Button>
          </div>
         </CardContent>
       
        </Card>
    </div>
  )
}

export default MultiStepForm