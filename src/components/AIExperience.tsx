import { AiConnect } from '@tensorpass/aiconnect'
import { AiConnectProvider } from '@tensorpass/aiconnect-react'
import '@tensorpass/aiconnect-react/styles.css'
import AssistantPanel from './AssistantPanel'

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
  devId: import.meta.env.VITE_TENSORPASS_DEV_ID,
})

export default function AIExperience() {
  return (
    <AiConnectProvider client={client}>
      <AssistantPanel />
    </AiConnectProvider>
  )
}
