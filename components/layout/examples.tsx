/**
 * Usage Examples for PageHeader and PageFooter Components
 *
 * These examples demonstrate various use cases for the extensible
 * header and footer components throughout the application.
 */

"use client"

import { PageHeader, PageFooter } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

// ============================================================================
// Example 1: Basic page with router back navigation
// ============================================================================
export function BasicPageExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Settings"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Page content */}
      </main>

      <PageFooter
        action={{
          label: "Save Changes",
          onClick: () => console.log("Saving..."),
        }}
      />
    </div>
  )
}

// ============================================================================
// Example 2: Multi-step form with custom back handler
// ============================================================================
export function MultiStepFormExample() {
  const currentStep = 2
  const totalSteps = 4

  const handlePreviousStep = () => {
    console.log("Going to previous step")
  }

  const handleNextStep = () => {
    console.log("Going to next step")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title={`Step ${currentStep} of ${totalSteps}`}
        subtitle="Complete your profile"
        showBack={currentStep > 1}
        onBack={handlePreviousStep}
        backIconOnly
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Form content */}
      </main>

      <PageFooter
        sticky
        action={{
          label: currentStep === totalSteps ? "Complete" : "Next",
          onClick: handleNextStep,
          disabled: false,
        }}
        secondaryActions={
          currentStep > 1 && (
            <Button variant="ghost" onClick={handlePreviousStep}>
              Back
            </Button>
          )
        }
      />
    </div>
  )
}

// ============================================================================
// Example 3: Page with actions in header
// ============================================================================
export function PageWithHeaderActionsExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back!"
        actions={
          <Button variant="outline" size="sm">
            <Settings className="size-4" />
            Settings
          </Button>
        }
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Page content */}
      </main>
    </div>
  )
}

// ============================================================================
// Example 4: Form with loading state
// ============================================================================
export function LoadingStateExample() {
  const isLoading = true

  const handleSubmit = () => {
    console.log("Submitting form...")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Edit Profile"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Form content */}
      </main>

      <PageFooter
        action={{
          label: isLoading ? "Saving..." : "Save",
          onClick: handleSubmit,
          loading: isLoading,
          disabled: isLoading,
        }}
      />
    </div>
  )
}

// ============================================================================
// Example 5: Footer with multiple actions
// ============================================================================
export function MultipleActionsExample() {
  const hasChanges = true

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Document Editor"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Editor content */}
      </main>

      <PageFooter
        action={{
          label: "Publish",
          onClick: () => console.log("Publishing..."),
          disabled: !hasChanges,
        }}
        secondaryActions={
          <>
            <Button variant="outline" onClick={() => console.log("Save draft")}>
              Save Draft
            </Button>
            <Button variant="ghost" onClick={() => console.log("Preview")}>
              Preview
            </Button>
          </>
        }
      />
    </div>
  )
}

// ============================================================================
// Example 6: Destructive action
// ============================================================================
export function DestructiveActionExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Delete Account"
        subtitle="This action cannot be undone"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Warning content */}
      </main>

      <PageFooter
        action={{
          label: "Delete Account",
          onClick: () => console.log("Deleting account..."),
          variant: "destructive",
        }}
        secondaryActions={
          <Button variant="ghost" onClick={() => console.log("Cancel")}>
            Cancel
          </Button>
        }
      />
    </div>
  )
}

// ============================================================================
// Example 7: Custom footer content
// ============================================================================
export function CustomFooterContentExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Checkout"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4">
        {/* Checkout content */}
      </main>

      <PageFooter
        sticky
        action={{
          label: "Place Order",
          onClick: () => console.log("Placing order..."),
        }}
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total:</span>
          <span className="text-lg font-semibold">$99.99</span>
        </div>
      </PageFooter>
    </div>
  )
}

// ============================================================================
// Example 8: Header with custom content below
// ============================================================================
export function HeaderWithCustomContentExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Projects"
        subtitle="Manage your projects"
        showBack
        className="p-4 border-b"
      >
        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="sm">All</Button>
          <Button variant="ghost" size="sm">Active</Button>
          <Button variant="ghost" size="sm">Archived</Button>
        </div>
      </PageHeader>

      <main className="flex-1 p-4">
        {/* Projects list */}
      </main>
    </div>
  )
}

// ============================================================================
// Example 9: Minimal usage
// ============================================================================
export function MinimalExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Simple Page"
        className="p-4"
      />

      <main className="flex-1 p-4">
        {/* Content */}
      </main>

      <PageFooter
        action={{
          label: "Continue",
          onClick: () => console.log("Continue"),
        }}
      />
    </div>
  )
}

// ============================================================================
// Example 10: Onboarding integration
// ============================================================================
export function OnboardingIntegrationExample() {
  const step = 1
  const totalSteps = 4
  const isValid = true

  const goToNextStep = () => {
    console.log("Next step")
  }

  const goToPreviousStep = () => {
    console.log("Previous step")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Complete Your Profile"
        subtitle={`Step ${step} of ${totalSteps}`}
        showBack={step > 1}
        onBack={goToPreviousStep}
        backIconOnly
        className="p-4"
      />

      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Step content */}
      </main>

      <PageFooter
        sticky
        showBorder
        action={{
          label: step === totalSteps ? "Finish" : "Continue",
          onClick: goToNextStep,
          disabled: !isValid,
          size: "lg",
        }}
      />
    </div>
  )
}
