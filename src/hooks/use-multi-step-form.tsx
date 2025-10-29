import { billingInfoSchema, personalInfoSchema, professionalInfoSchema, type Step, type StepFormData } from "@/types";
import { Briefcase, CreditCard, User } from "lucide-react";
import { useState } from "react";
// import { is } from "zod/locales";

const stepSchemas = [
    personalInfoSchema,
    professionalInfoSchema,
    billingInfoSchema,
];

export const steps: Step[] = [
    {id : 'personal', name: 'Personal Info', icon: User},
    {id : 'professional', name: 'Professional Info', icon: Briefcase},
    {id : 'billing', name: 'Billing Info', icon: CreditCard},
];

export function useMultiStepForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<Partial<StepFormData>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;


    // Returns the schema for the current step
    const getCurrentStepSchema = () => stepSchemas[currentStep];

    // Go to the next step

    const goToNextStep = () => {
        if(!isLastStep) return setCurrentStep(prev=>prev+1);
    }
    
    // Go to the previous step
    const goToPreviousStep = () => {
        if(!isFirstStep) return setCurrentStep(prev=>prev-1);
    }


    // Merge and update form data
    const updateFormData = (newData : Partial<StepFormData>) => {
        setFormData(prev=>({
            ...prev,
            ...newData
        }))
    }

    //Submit the form
    const submitForm = (data: StepFormData) => {
        setIsSubmitted(true);
        console.log("Form submitted successfully", data);
    }


    // Reset the form
    const resetForm = () => {
        setCurrentStep(0);
        setFormData({});
        setIsSubmitted(false);
    }

    return {
        currentStep,
        formData,
        isFirstStep,
        isLastStep,
        isSubmitted,
        steps,

        getCurrentStepSchema,
        goToNextStep,
        goToPreviousStep,
        updateFormData,
        submitForm,
        resetForm,
    }

}