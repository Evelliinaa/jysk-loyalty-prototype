import { MessageSettings } from '../../components/MessageSettings'
import { SubPage } from './SubPage'

export function Messages() {
  return (
    <SubPage title="Messages">
      <p className="mb-6 text-sm text-ink-muted">Offers, new looks and stamp news. Changes save straight away.</p>
      <MessageSettings />
    </SubPage>
  )
}
