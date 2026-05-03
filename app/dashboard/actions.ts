'use server'

import { cookies } from 'next/headers'
import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createNote(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const title = formData.get('title') as string
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    const { error } = await supabase.from('notes').insert({ title, user_id: user.id })
    if (!error) {
      revalidatePath('/dashboard')
    }
  }
}

export async function deleteNote(id: number) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { error } = await supabase.from('notes').delete().match({ id })

  if (!error) {
    revalidatePath('/dashboard')
  }
}
