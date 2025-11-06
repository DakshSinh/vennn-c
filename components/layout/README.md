# Layout Components

Extensible and composable header and footer components for consistent page layouts throughout the application.

## Components

### PageHeader

A flexible header component that supports titles, subtitles, back navigation, and custom actions.

#### Features

- **Title and Subtitle**: Display page title with optional descriptive text
- **Back Navigation**: Integrated back button with router navigation or custom handler
- **Custom Actions**: Add buttons or other elements to the header's right side
- **Flexible Content**: Additional content area below the header
- **Responsive**: Mobile-friendly with proper text truncation
- **Customizable**: Full className control for styling

#### Basic Usage

```tsx
import { PageHeader } from "@/components/layout"

function MyPage() {
  return (
    <PageHeader
      title="Settings"
      subtitle="Manage your preferences"
      showBack
    />
  )
}
```

#### With Custom Back Handler (Multi-step Forms)

```tsx
import { PageHeader } from "@/components/layout"

function OnboardingStep() {
  const goToPreviousStep = () => {
    // Custom logic for going back a step
    console.log("Going to previous step")
  }

  return (
    <PageHeader
      title="Step 2 of 4"
      subtitle="Enter your details"
      showBack
      onBack={goToPreviousStep} // Custom handler instead of router.back()
      backIconOnly // Show only the arrow icon
    />
  )
}
```

#### With Header Actions

```tsx
import { PageHeader } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

function Dashboard() {
  return (
    <PageHeader
      title="Dashboard"
      subtitle="Welcome back!"
      actions={
        <Button variant="outline" size="sm">
          <Settings className="size-4" />
          Settings
        </Button>
      }
    />
  )
}
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `React.ReactNode` | Required | The title to display |
| `subtitle` | `React.ReactNode` | - | Optional subtitle or description |
| `showBack` | `boolean` | `false` | Whether to show the back button |
| `onBack` | `() => void` | - | Custom back handler. If not provided, uses `router.back()` |
| `backLabel` | `string` | `"Back"` | Custom back button label |
| `backIconOnly` | `boolean` | `false` | Show only the arrow icon without text |
| `className` | `string` | - | Additional className for the container |
| `titleClassName` | `string` | - | Additional className for the title |
| `subtitleClassName` | `string` | - | Additional className for the subtitle |
| `actions` | `React.ReactNode` | - | Content to render on the right side |
| `children` | `React.ReactNode` | - | Content to render below the header |

---

### PageFooter

A flexible footer component with primary action button support, loading states, and secondary actions.

#### Features

- **Primary Action Button**: Configurable button with loading and disabled states
- **Secondary Actions**: Support for additional buttons or links
- **Custom Content**: Additional content area above the actions
- **Sticky Footer**: Optional sticky positioning at the bottom
- **Loading States**: Built-in loading spinner support
- **Responsive**: Proper layout on all screen sizes

#### Basic Usage

```tsx
import { PageFooter } from "@/components/layout"

function MyPage() {
  const handleSave = () => {
    console.log("Saving...")
  }

  return (
    <PageFooter
      action={{
        label: "Save Changes",
        onClick: handleSave,
      }}
    />
  )
}
```

#### With Loading State

```tsx
import { PageFooter } from "@/components/layout"

function EditProfile() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    setIsLoading(true)
    // Save logic...
    setIsLoading(false)
  }

  return (
    <PageFooter
      action={{
        label: isLoading ? "Saving..." : "Save",
        onClick: handleSubmit,
        loading: isLoading,
        disabled: isLoading,
      }}
    />
  )
}
```

#### With Secondary Actions

```tsx
import { PageFooter } from "@/components/layout"
import { Button } from "@/components/ui/button"

function DocumentEditor() {
  return (
    <PageFooter
      action={{
        label: "Publish",
        onClick: () => console.log("Publishing..."),
      }}
      secondaryActions={
        <>
          <Button variant="outline" onClick={() => console.log("Save draft")}>
            Save Draft
          </Button>
          <Button variant="ghost" onClick={() => console.log("Cancel")}>
            Cancel
          </Button>
        </>
      }
    />
  )
}
```

#### Sticky Footer with Custom Content

```tsx
import { PageFooter } from "@/components/layout"

function Checkout() {
  return (
    <PageFooter
      sticky
      action={{
        label: "Place Order",
        onClick: () => console.log("Placing order..."),
        size: "lg",
      }}
    >
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Total:</span>
        <span className="text-lg font-semibold">$99.99</span>
      </div>
    </PageFooter>
  )
}
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `action` | `ActionConfig` | - | Primary action button configuration |
| `secondaryActions` | `React.ReactNode` | - | Secondary actions to render |
| `children` | `React.ReactNode` | - | Content to render before actions |
| `className` | `string` | - | Additional className for the container |
| `sticky` | `boolean` | `false` | Whether to make the footer sticky |
| `showBorder` | `boolean` | `true` | Whether to show a top border |

#### ActionConfig

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `React.ReactNode` | Required | Button label |
| `onClick` | `() => void` | Required | Click handler |
| `disabled` | `boolean` | `false` | Whether the button is disabled |
| `loading` | `boolean` | `false` | Whether to show loading state |
| `variant` | `ButtonVariant` | `"default"` | Button variant |
| `size` | `ButtonSize` | `"default"` | Button size |
| `icon` | `React.ReactNode` | - | Icon to show before label |
| `className` | `string` | - | Additional className for the button |

---

## Complete Page Example

```tsx
"use client"

import { PageHeader, PageFooter } from "@/components/layout"
import { useState } from "react"

export default function EditProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    // Save logic...
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setHasChanges(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Edit Profile"
        subtitle="Update your personal information"
        showBack
        className="p-4 border-b"
      />

      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Form content */}
        <p>Your profile form goes here...</p>
      </main>

      <PageFooter
        sticky
        action={{
          label: isLoading ? "Saving..." : "Save Changes",
          onClick: handleSave,
          loading: isLoading,
          disabled: !hasChanges || isLoading,
        }}
      />
    </div>
  )
}
```

## Multi-step Form Example

```tsx
"use client"

import { PageHeader, PageFooter } from "@/components/layout"
import { useState } from "react"

export default function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4
  const [isValid, setIsValid] = useState(false)

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    } else {
      console.log("Complete onboarding")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader
        title="Complete Your Profile"
        subtitle={`Step ${currentStep} of ${totalSteps}`}
        showBack={currentStep > 1}
        onBack={handleBack}
        backIconOnly
        className="p-4"
      />

      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Step content based on currentStep */}
        <p>Step {currentStep} content goes here...</p>
      </main>

      <PageFooter
        sticky
        action={{
          label: currentStep === totalSteps ? "Finish" : "Continue",
          onClick: handleNext,
          disabled: !isValid,
          size: "lg",
        }}
      />
    </div>
  )
}
```

## Design Patterns

### Page Layout Pattern

For consistent page layouts, follow this structure:

```tsx
<div className="min-h-screen flex flex-col">
  <PageHeader {...headerProps} />
  <main className="flex-1">{/* Content */}</main>
  <PageFooter {...footerProps} />
</div>
```

### Router Back vs Custom Handler

- **Router Back** (default): Use when navigating between distinct pages
  ```tsx
  <PageHeader title="Settings" showBack />
  ```

- **Custom Handler**: Use for multi-step forms, wizards, or custom navigation
  ```tsx
  <PageHeader
    title="Step 2"
    showBack
    onBack={() => setStep(prev => prev - 1)}
  />
  ```

### Loading States

Always provide feedback during async operations:

```tsx
<PageFooter
  action={{
    label: loading ? "Saving..." : "Save",
    onClick: handleSave,
    loading: loading,
    disabled: loading || !hasChanges,
  }}
/>
```

## Accessibility

Both components follow accessibility best practices:

- Semantic HTML (`<header>`, `<footer>`)
- Proper ARIA labels for icon-only buttons
- Keyboard navigation support
- Focus management
- Screen reader friendly

## Examples File

See `examples.tsx` for 10+ complete usage examples covering various scenarios.

## Integration with Existing Code

These components can be integrated into existing pages:

1. **Onboarding Flow**: Replace custom headers with `PageHeader`
2. **Profile Page**: Use `PageFooter` for save actions
3. **Settings Pages**: Consistent header/footer across all settings
4. **Forms**: Standardize multi-step form navigation

## TypeScript Support

Full TypeScript support with exported types:

```tsx
import type { PageHeaderProps, PageFooterProps } from "@/components/layout"
```
