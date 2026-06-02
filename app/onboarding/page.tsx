import { OnboardingProvider } from '../../components/onboarding/OnboardingProvider'
import { OnboardingScreen } from '../../components/onboarding/OnboardingScreen'

const OnboardingPage = () => (
  <OnboardingProvider>
    <OnboardingScreen />
  </OnboardingProvider>
)

export default OnboardingPage
