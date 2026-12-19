"use client"

import { useState } from "react"

import { CONTACT } from "@/lib/site"
import { parseInquiryPayload, type FieldErrorCode } from "@/lib/validation"

export function useInquirySubmit() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [fields, setFields] = useState<Record<string, FieldErrorCode>>({})

  async function submit(payload: unknown, label: (code: string) => string) {
    if (submitting) return false
    setSubmitting(true)
    setError("")
    setFields({})

    // Static hosting has no server to store inquiries. The form is checked in the
    // browser and then opens WhatsApp with the details written out, so the visitor
    // sends them to the club's own number.
    const parsed = parseInquiryPayload(payload)
    if (!parsed.ok) {
      setFields(parsed.fields)
      setError(label(parsed.error))
      setSubmitting(false)
      return false
    }

    const lines = Object.entries(parsed.data)
      .filter(([key, value]) => value !== "" && value !== undefined && key !== "marketingConsent")
      .map(([key, value]) => `${key}: ${String(value)}`)
    const text = `PADELTECH\n${lines.join("\n")}`
    window.open(`${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener")
    setSuccess(true)
    setSubmitting(false)
    return true
  }

  return { submitting, success, error, fields, submit }
}

export function fieldMessage(
  code: FieldErrorCode | undefined,
  t: { required: string; invalidEmail: string; error: string }
) {
  if (!code) return undefined
  if (code === "invalidEmail") return t.invalidEmail
  if (code === "required") return t.required
  return t.error
}
