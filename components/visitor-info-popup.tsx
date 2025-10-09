"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { initializeApp, getApps } from "firebase/app"
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore"

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const db = getFirestore(app)

interface FormData {
  full_name: string
  email: string
  phone: string
  industry: string
  job_title: string
  reason_for_visit: string
}

export default function VisitorInfoPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [formData, setFormData] = useState<FormData>({
    full_name: "",
    email: "",
    phone: "",
    industry: "",
    job_title: "",
    reason_for_visit: "",
  })

  useEffect(() => {
    // Check if user has already submitted the form
    const hasSubmitted = localStorage.getItem("ndl_visitor_submitted")
    if (!hasSubmitted) {
      setIsOpen(true)
      // Prevent scrolling when popup is open
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    }

    if (!formData.industry) {
      newErrors.industry = "Please select an industry"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Fetch IP address
      const ipResponse = await fetch("https://api.ipify.org?format=json")
      const ipData = await ipResponse.json()

      // Get user agent
      const userAgent = navigator.userAgent

      // Store in Firestore
      await addDoc(collection(db, "users"), {
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        industry: formData.industry,
        job_title: formData.job_title,
        reason_for_visit: formData.reason_for_visit,
        ip_address: ipData.ip,
        user_agent: userAgent,
        created: serverTimestamp(),
      })

      // Show thank you message
      setShowThankYou(true)

      // After 2 seconds, close popup and mark as submitted
      setTimeout(() => {
        localStorage.setItem("ndl_visitor_submitted", "true")
        setIsOpen(false)
        document.body.style.overflow = "unset"
      }, 2000)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting the form. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop blur */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />

      {/* Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {showThankYou ? (
            // Thank you message
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a8a] mb-2">Thank You!</h2>
              <p className="text-gray-600">Your information has been submitted successfully.</p>
            </div>
          ) : (
            // Form
            <>
              {/* Header */}
              <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] p-6 text-white">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome to Naval Dockyard Limited</h2>
                  <p className="text-blue-100">Kindly provide a few details to help us serve you better.</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                  {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all"
                    placeholder="+234 801 234 5678"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                {/* Industry */}
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                    Industry / Sector <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Select an industry</option>
                    <option value="Marine / Shipping">Marine / Shipping</option>
                    <option value="Oil & Gas">Oil & Gas</option>
                    <option value="Logistics / Transport">Logistics / Transport</option>
                    <option value="Engineering / Manufacturing">Engineering / Manufacturing</option>
                    <option value="Government / Defense">Government / Defense</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.industry && <p className="text-red-500 text-sm mt-1">{errors.industry}</p>}
                </div>

                {/* Job Title */}
                <div>
                  <label htmlFor="job_title" className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title / Role
                  </label>
                  <input
                    type="text"
                    id="job_title"
                    name="job_title"
                    value={formData.job_title}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all"
                    placeholder="e.g., Marine Engineer"
                  />
                </div>

                {/* Reason for Visit */}
                <div>
                  <label htmlFor="reason_for_visit" className="block text-sm font-medium text-gray-700 mb-1">
                    Reason for Visit
                  </label>
                  <select
                    id="reason_for_visit"
                    name="reason_for_visit"
                    value={formData.reason_for_visit}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Select a reason</option>
                    <option value="Ship repair or maintenance">Ship repair or maintenance</option>
                    <option value="Docking inquiry">Docking inquiry</option>
                    <option value="Partnership / business inquiry">Partnership / business inquiry</option>
                    <option value="Career / recruitment">Career / recruitment</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white py-3 px-6 rounded-lg font-semibold hover:from-[#1e40af] hover:to-[#2563eb] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Continue to Website"
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Your information is secure and will only be used to improve your experience.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  )
}
