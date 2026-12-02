import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { listOccasions } from '@/data/repositories/occasions'
import { deleteReminder, listReminders, saveReminder } from '@/data/repositories/users'
import { formatDate } from '@/lib/money'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Field'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'

export default function AccountRemindersPage() {
  const occasions = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const reminders = useQuery({ queryKey: ['reminders'], queryFn: listReminders })
  const client = useQueryClient()
  const [name, setName] = useState('')
  const [occasion, setOccasion] = useState('diwali')
  const [date, setDate] = useState('')

  async function add() {
    if (!name.trim() || !date) {
      toast('Add a name and a date first')
      return
    }
    await saveReminder({ id: `rem-${Date.now()}`, name: name.trim(), occasionSlug: occasion, date })
    void client.invalidateQueries({ queryKey: ['reminders'] })
    setName('')
    setDate('')
    toast('Reminder saved', { description: 'Demo only, nothing is sent by email or SMS.' })
  }

  return (
    <div>
      <h2 className="font-display text-[24px] text-clay-800">Occasion reminders</h2>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay-600">
        A note of who you buy for, and when. Nothing is sent in this demo.
      </p>

      <div className="mt-5 rounded-[12px] border border-hairline-light bg-white p-5">
        <p className="text-[11px] text-clay-600">Add a reminder</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_1fr_1fr_auto]">
          <div>
            <label htmlFor="rem-name" className="sr-only">Name</label>
            <Input id="rem-name" tone="light" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
          </div>
          <div>
            <label htmlFor="rem-occasion" className="sr-only">Occasion</label>
            <select
              id="rem-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="h-12 w-full rounded-[10px] border border-hairline-light bg-white px-3 text-[16px] text-clay-800 outline-none focus:border-clay-800/40"
            >
              {(occasions.data ?? []).map((o) => (
                <option key={o.slug} value={o.slug}>{o.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="rem-date" className="sr-only">Date</label>
            <Input id="rem-date" tone="light" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <Button variant="light" onClick={() => void add()}>
            <Plus size={14} strokeWidth={1.8} />
            Add
          </Button>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {reminders.isLoading ? (
          <Skeleton className="h-16 w-full bg-sandal-200" />
        ) : (reminders.data ?? []).length === 0 ? (
          <EmptyState tone="light" title="No reminders" body="Add a birthday, an anniversary or a festival you buy for." />
        ) : (
          (reminders.data ?? []).map((reminder) => (
            <div key={reminder.id} className="flex items-center justify-between gap-3 rounded-[10px] border border-hairline-light bg-white px-4 py-3">
              <div>
                <p className="text-[13px] text-clay-800">{reminder.name}</p>
                <p className="text-[11.5px] text-clay-600">
                  {occasions.data?.find((o) => o.slug === reminder.occasionSlug)?.name ?? reminder.occasionSlug} ·{' '}
                  {formatDate(reminder.date)}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await deleteReminder(reminder.id)
                  void client.invalidateQueries({ queryKey: ['reminders'] })
                  toast('Reminder removed')
                }}
                className="grid size-8 place-items-center rounded-full text-clay-600 hover:bg-sandal-100 hover:text-kumkum-500"
                aria-label={`Delete reminder for ${reminder.name}`}
              >
                <Trash2 size={13} strokeWidth={1.6} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
