'use client';

import { useState } from 'react';
import PersonalInfo from '../PersonalInfo/page';
import ProfessionalInfo from '../ProfessionalInfo/page';
import Documents from '../Documents/page';
import AccountAccess from '../AccountAccess/page';

import {
  UserIcon,
  BriefcaseIcon,
  DocumentIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';

import '../style.css';

export default function AddEmployeePage(
) {
  const [step, setStep] = useState(0);

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);
  const handleStepClick = (index: number) => setStep(index);

  const steps = [
    {title: 'Personal Information', icon: <UserIcon className="step-icon" /> },
    { title: 'Professional Information', icon: <BriefcaseIcon className="step-icon" /> },
    { title: 'Documents', icon: <DocumentIcon className="step-icon" /> },
    { title: 'Account Access', icon: <LockClosedIcon className="step-icon" /> },
  ];

  return (
    <div className="add-employee-container">
      {/* Stepper */}
      <div className="stepper">
        {steps.map((stepItem, index) => (

          <div
            className={`step ${index === step ? 'active' : ''}`}
            key={index}
            onClick={() => handleStepClick(index)} // 👈 tab click se step change
          >
            {stepItem.icon}
            <span>{stepItem.title}</span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="form-section">
        {step === 0 && <PersonalInfo onNext={handleNext} />}
        {step === 1 && (
          <ProfessionalInfo onNext={handleNext} onBack={handleBack} />
        )}
        {step === 2 && <Documents onNext={handleNext} onBack={handleBack} />}
        {step === 3 && <AccountAccess onBack={handleBack} />}
      </div>
    </div>
  );
}
