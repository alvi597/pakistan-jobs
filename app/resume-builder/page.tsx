"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Download, Eye, Edit3 } from "lucide-react"
import type { JSX } from "react/jsx-runtime"

interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  city: string
  address: string
  idCard: string
  portfolio: string
  linkedin: string
}

interface Experience {
  jobTitle: string
  startDate: string
  endDate: string
  current: boolean
  company: string
  location: string
  description: string
}

interface Education {
  degree: string
  graduationYear: string
  institution: string
  totalMarks: string
}

interface Skill {
  name: string
  level: string
}

interface Certificate {
  name: string
  organization: string
  duration: string
  issueDate: string
}

interface CustomSection {
  title: string
  content: string
}

export default function ResumeBuilder() {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    idCard: "",
    portfolio: "",
    linkedin: "",
  })
  const [objective, setObjective] = useState<string>("")
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [education, setEducation] = useState<Education[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [customSections, setCustomSections] = useState<CustomSection[]>([])
  const [activeTab, setActiveTab] = useState<string>("edit")

  const downloadPDF = async () => {
    try {
      const jsPDF = (await import("jspdf")).default

      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.getHeight()
      const margin = 20
      let yPosition = margin

      // Helper function to add text with word wrapping
      const addText = (text: string, x: number, y: number, maxWidth: number, fontSize = 10, color = [0, 0, 0]) => {
        doc.setFontSize(fontSize)
        doc.setTextColor(color[0], color[1], color[2])
        const lines = doc.splitTextToSize(text, maxWidth)
        doc.text(lines, x, y)
        return y + lines.length * (fontSize * 0.4) + 2
      }

      // Helper function to add section headers with blue color
      const addSectionHeader = (title: string, y: number) => {
        doc.setFontSize(12)
        doc.setFont(undefined, "bold")
        doc.setTextColor(0, 51, 153) // Blue color
        doc.text(title, margin, y)
        // Add underline
        doc.setDrawColor(0, 51, 153)
        doc.setLineWidth(0.5)
        doc.line(margin, y + 2, pageWidth - margin, y + 2)
        return y + 10
      }

      // Helper function to add section headers with blue color
      const addSectionHeaderWithBackground = (title: string, y: number) => {
        doc.setFontSize(12)
        doc.setFont(undefined, "bold")
        doc.setTextColor(0, 51, 153) // Blue color
        doc.setFillColor(240, 248, 255) // Light blue background
        doc.rect(margin, y - 2, pageWidth - 2 * margin, 12, "F")
        doc.text(title, margin + 2, y + 6)
        // Add underline
        doc.setDrawColor(0, 51, 153)
        doc.setLineWidth(0.5)
        doc.line(margin, y + 8, pageWidth - margin, y + 8)
        return y + 10
      }

      // Helper function to add section headers with blue color
      const addSectionHeaderWithBackgroundAndIcon = (title: string, y: number, icon: JSX.Element) => {
        doc.setFontSize(12)
        doc.setFont(undefined, "bold")
        doc.setTextColor(0, 51, 153) // Blue color
        doc.setFillColor(240, 248, 255) // Light blue background
        doc.rect(margin, y - 2, pageWidth - 2 * margin, 12, "F")
        doc.text(title, margin + 2, y + 6)
        // Add underline
        doc.setDrawColor(0, 51, 153)
        doc.setLineWidth(0.5)
        doc.line(margin, y + 8, pageWidth - margin, y + 8)
        return y + 10
      }

      // Check if we need a new page
      const checkNewPage = (requiredSpace: number) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          doc.addPage()
          yPosition = margin
        }
        return yPosition
      }

      // Header - Name in large font
      doc.setFontSize(24)
      doc.setFont(undefined, "bold")
      doc.setTextColor(0, 0, 0) // Black
      doc.text(personalInfo.fullName || "Your Name", pageWidth / 2, yPosition, { align: "center" })
      yPosition += 15

      doc.setFontSize(10)
      doc.setFont(undefined, "normal")
      doc.setTextColor(0, 0, 0) // Black
      const primaryContactLines = []
      if (personalInfo.email) primaryContactLines.push(personalInfo.email)
      if (personalInfo.phone) primaryContactLines.push(personalInfo.phone)

      const primaryContactText = primaryContactLines.join(" | ")
      if (primaryContactText) {
        doc.text(primaryContactText, pageWidth / 2, yPosition, { align: "center" })
        yPosition += 8
      }

      const additionalDetails = []
      if (personalInfo.address) additionalDetails.push(`Address: ${personalInfo.address}`)
      if (personalInfo.idCard) additionalDetails.push(`ID Card: ${personalInfo.idCard}`)
      if (personalInfo.portfolio) additionalDetails.push(`Portfolio: ${personalInfo.portfolio}`)
      if (personalInfo.linkedin) additionalDetails.push(`LinkedIn: ${personalInfo.linkedin}`)

      if (additionalDetails.length > 0) {
        // Split details into multiple lines if too long
        const maxWidth = pageWidth - 2 * margin
        additionalDetails.forEach((detail) => {
          const [label, ...valueParts] = detail.split(": ")
          const value = valueParts.join(": ")

          // Draw label in blue
          doc.setTextColor(0, 51, 153) // Blue color
          doc.setFont(undefined, "bold")
          const labelWidth = doc.getTextWidth(label + ": ")
          doc.text(label + ": ", pageWidth / 2 - maxWidth / 2, yPosition)

          // Draw value in black
          doc.setTextColor(0, 0, 0) // Black color
          doc.setFont(undefined, "normal")
          doc.text(value, pageWidth / 2 - maxWidth / 2 + labelWidth, yPosition)
          yPosition += 6
        })
        yPosition += 5
      }

      // Professional Objective
      if (objective) {
        yPosition = checkNewPage(30)
        yPosition = addSectionHeader("PROFESSIONAL OBJECTIVE", yPosition)
        doc.setFont(undefined, "normal")
        yPosition = addText(objective, margin, yPosition, pageWidth - 2 * margin, 10, [0, 0, 0])
        yPosition += 8
      }

      // Work Experience
      if (experiences.length > 0) {
        yPosition = checkNewPage(40)
        yPosition = addSectionHeader("WORK EXPERIENCE", yPosition)

        experiences.forEach((exp) => {
          yPosition = checkNewPage(35)

          // Job title and dates
          doc.setFont(undefined, "bold")
          doc.setFontSize(11)
          doc.setTextColor(0, 0, 0)
          doc.text(exp.jobTitle, margin, yPosition)
          doc.text(`${exp.startDate} - ${exp.current ? "Present" : exp.endDate}`, pageWidth - margin, yPosition, {
            align: "right",
          })
          yPosition += 6

          // Company and location
          doc.setFont(undefined, "normal")
          doc.setFontSize(10)
          const eduDetails = `${exp.company} • ${exp.location}${exp.gpa ? ` • GPA: ${exp.gpa}` : ""}`
          yPosition = addText(eduDetails, margin, yPosition, pageWidth - 2 * margin, 10, [0, 0, 0])
          yPosition += 8

          // Description
          if (exp.description) {
            yPosition = addText(exp.description, margin, yPosition, pageWidth - 2 * margin, 10, [0, 0, 0])
          }
          yPosition += 8
        })
      }

      // Education
      if (education.length > 0) {
        yPosition = checkNewPage(60)
        yPosition = addSectionHeaderWithBackground("EDUCATION", yPosition)

        yPosition += 5

        // Table headers with background
        doc.setFillColor(240, 248, 255) // Light blue background
        doc.rect(margin, yPosition - 2, pageWidth - 2 * margin, 12, "F")

        doc.setFont(undefined, "bold")
        doc.setFontSize(10)
        doc.setTextColor(0, 100, 200) // Blue color for headers
        doc.text("Degree", margin + 2, yPosition + 6)
        doc.text("Institute", margin + 65, yPosition + 6)
        doc.text("Year", margin + 135, yPosition + 6)
        doc.text("Marks", margin + 157, yPosition + 6)

        // Draw table borders
        doc.setDrawColor(0, 100, 200)
        doc.setLineWidth(0.5)
        // Header border
        doc.rect(margin, yPosition - 2, pageWidth - 2 * margin, 12)
        // Vertical lines
        doc.line(margin + 60, yPosition - 2, margin + 60, yPosition + 10)
        doc.line(margin + 130, yPosition - 2, margin + 130, yPosition + 10)
        doc.line(margin + 155, yPosition - 2, margin + 155, yPosition + 10)

        yPosition += 15

        education.forEach((edu, index) => {
          yPosition = checkNewPage(20)

          // Alternating row colors
          if (index % 2 === 0) {
            doc.setFillColor(250, 250, 250) // Light gray for even rows
            doc.rect(margin, yPosition - 2, pageWidth - 2 * margin, 15, "F")
          }

          // Table row data
          doc.setFont(undefined, "normal")
          doc.setFontSize(9)
          doc.setTextColor(0, 0, 0)

          // Handle long institute names with text wrapping
          const instituteText = edu.institution
          const maxInstituteWidth = 65 // Maximum width for institute column
          const instituteLines = doc.splitTextToSize(instituteText, maxInstituteWidth)
          doc.text(edu.degree, margin + 2, yPosition + 6)
          doc.text(instituteLines, margin + 62, yPosition + 6)
          doc.text(edu.graduationYear, margin + 137, yPosition + 6)

          const marksText = edu.totalMarks
          const marksWidth = doc.getTextWidth(marksText)
          const marksColumnStart = margin + 155
          const marksColumnWidth = pageWidth - 2 * margin - 155 // Available width from column start to page end
          const marksXPosition = marksColumnStart + (marksColumnWidth - marksWidth) / 2
          doc.text(marksText, marksXPosition, yPosition + 6)

          const rowHeight = Math.max(15, instituteLines.length * 5 + 5)

          // Row borders
          doc.setDrawColor(200, 200, 200)
          doc.setLineWidth(0.3)
          doc.rect(margin, yPosition - 2, pageWidth - 2 * margin, rowHeight)
          doc.line(margin + 60, yPosition - 2, margin + 60, yPosition - 2 + rowHeight)
          doc.line(margin + 130, yPosition - 2, margin + 130, yPosition - 2 + rowHeight)
          doc.line(margin + 155, yPosition - 2, margin + 155, yPosition - 2 + rowHeight)

          yPosition += rowHeight
        })

        yPosition += 10
      }

      if (certificates.length > 0) {
        yPosition = checkNewPage(40)
        yPosition = addSectionHeader("CERTIFICATIONS", yPosition)

        certificates.forEach((cert) => {
          yPosition = checkNewPage(60) // Increased space for new format

          doc.setFont(undefined, "normal")
          doc.setFontSize(10)

          // Certificate Name
          doc.setTextColor(0, 102, 204) // Blue color
          doc.text("Certificate Name:", margin, yPosition)
          doc.setTextColor(0, 0, 0) // Black color
          doc.text(cert.name, margin + 50, yPosition)
          yPosition += 6

          // Organization
          doc.setTextColor(0, 102, 204) // Blue color
          doc.text("Organization:", margin, yPosition)
          doc.setTextColor(0, 0, 0) // Black color
          doc.text(cert.organization, margin + 50, yPosition)
          yPosition += 6

          // Issue Date
          doc.setTextColor(0, 102, 204) // Blue color
          doc.text("Issue Date:", margin, yPosition)
          doc.setTextColor(0, 0, 0) // Black color
          doc.text(cert.issueDate, margin + 50, yPosition)
          yPosition += 6

          // Duration (if provided)
          if (cert.duration) {
            doc.setTextColor(0, 102, 204) // Blue color
            doc.text("Duration:", margin, yPosition)
            doc.setTextColor(0, 0, 0) // Black color
            doc.text(cert.duration, margin + 50, yPosition)
            yPosition += 6
          }

          yPosition += 8 // Extra space between certificates
        })
      }

      if (skills.length > 0) {
        yPosition = checkNewPage(30)
        yPosition = addSectionHeader("SKILLS", yPosition)

        doc.setFont(undefined, "normal")
        doc.setFontSize(10)
        doc.setTextColor(0, 0, 0)

        skills.forEach((skill) => {
          yPosition = checkNewPage(15)
          doc.text("•", margin, yPosition)
          doc.text(skill.name, margin + 8, yPosition)
          yPosition += 6
        })
        yPosition += 5
      }

      // Custom Sections
      customSections.forEach((section) => {
        if (section.title && section.content) {
          yPosition = checkNewPage(30)
          yPosition = addSectionHeader(section.title.toUpperCase(), yPosition)
          doc.setFont(undefined, "normal")
          yPosition = addText(section.content, margin, yPosition, pageWidth - 2 * margin, 10, [0, 0, 0])
          yPosition += 8
        }
      })

      // Save the PDF
      doc.save(`${personalInfo.fullName || "Resume"}_Resume.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Error generating PDF. Please try again.")
    }
  }

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        jobTitle: "",
        startDate: "",
        endDate: "",
        current: false,
        company: "",
        location: "",
        description: "",
      },
    ])
  }

  const addEducation = () => {
    setEducation([
      ...education,
      {
        degree: "",
        graduationYear: "",
        institution: "",
        totalMarks: "",
      },
    ])
  }

  const addSkill = () => {
    setSkills([
      ...skills,
      {
        name: "",
        level: "Intermediate",
      },
    ])
  }

  const addCertificate = () => {
    setCertificates([
      ...certificates,
      {
        name: "",
        organization: "",
        duration: "",
        issueDate: "",
      },
    ])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Builder</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create a professional, ATS-friendly resume that gets you noticed by employers
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="flex space-x-1 bg-white p-1 rounded-lg shadow border">
            <Button
              variant={activeTab === "edit" ? "default" : "ghost"}
              onClick={() => setActiveTab("edit")}
              className="flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Edit Resume
            </Button>
            <Button
              variant={activeTab === "preview" ? "default" : "ghost"}
              onClick={() => setActiveTab("preview")}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Preview & Download
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Edit Panel */}
          {activeTab === "edit" && (
            <div className="lg:col-span-2 space-y-6">
              {/* ... existing personal info, objective, experience, education cards ... */}

              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name</label>
                      <Input
                        value={personalInfo.fullName}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <Input
                        type="email"
                        value={personalInfo.email}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <Input
                        value={personalInfo.phone}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                        placeholder="+92 300 1234567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">City</label>
                      <Input
                        value={personalInfo.city}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, city: e.target.value })}
                        placeholder="Lahore, Pakistan"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Address</label>
                      <Input
                        value={personalInfo.address}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                        placeholder="Complete address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">CNIC</label>
                      <Input
                        value={personalInfo.idCard}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, idCard: e.target.value })}
                        placeholder="12345-1234567-1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Portfolio</label>
                      <Input
                        value={personalInfo.portfolio}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, portfolio: e.target.value })}
                        placeholder="https://yourportfolio.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">LinkedIn</label>
                      <Input
                        value={personalInfo.linkedin}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Professional Objective</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    placeholder="Write a brief professional objective (2-3 sentences)"
                    rows={4}
                    className="resize-none"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Work Experience</CardTitle>
                  <Button onClick={addExperience} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Experience
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {experiences.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No work experience added yet</p>
                  )}
                  {experiences.map((exp, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Job Title</label>
                          <Input
                            value={exp.jobTitle}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].jobTitle = e.target.value
                              setExperiences(newExperiences)
                            }}
                            placeholder="Software Engineer"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Company</label>
                          <Input
                            value={exp.company}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].company = e.target.value
                              setExperiences(newExperiences)
                            }}
                            placeholder="Company Name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Start Date</label>
                          <Input
                            value={exp.startDate}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].startDate = e.target.value
                              setExperiences(newExperiences)
                            }}
                            placeholder="Jan 2020"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">End Date</label>
                          <Input
                            value={exp.endDate}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].endDate = e.target.value
                              setExperiences(newExperiences)
                            }}
                            placeholder="Dec 2022"
                            disabled={exp.current}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Location</label>
                          <Input
                            value={exp.location}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].location = e.target.value
                              setExperiences(newExperiences)
                            }}
                            placeholder="Lahore, Pakistan"
                          />
                        </div>
                        <div className="flex items-center space-x-2 pt-6">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => {
                              const newExperiences = [...experiences]
                              newExperiences[index].current = e.target.checked
                              if (e.target.checked) {
                                newExperiences[index].endDate = ""
                              }
                              setExperiences(newExperiences)
                            }}
                          />
                          <label className="text-sm">Currently working here</label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Job Description</label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => {
                            const newExperiences = [...experiences]
                            newExperiences[index].description = e.target.value
                            setExperiences(newExperiences)
                          }}
                          placeholder="Describe your responsibilities and achievements"
                          rows={3}
                        />
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          const newExperiences = experiences.filter((_, i) => i !== index)
                          setExperiences(newExperiences)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Education</CardTitle>
                  <Button onClick={addEducation} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Education
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {education.length === 0 && <p className="text-gray-500 text-center py-4">No education added yet</p>}

                  {education.length > 0 && (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-blue-50">
                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-medium text-blue-700">
                              Degree
                            </th>
                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-medium text-blue-700">
                              Institute
                            </th>
                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-medium text-blue-700">
                              Graduation Year
                            </th>
                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-medium text-blue-700">
                              Total Marks
                            </th>
                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-medium text-blue-700">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {education.map((edu, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 px-3 py-2">
                                <Input
                                  value={edu.degree}
                                  onChange={(e) => {
                                    const newEducation = [...education]
                                    newEducation[index].degree = e.target.value
                                    setEducation(newEducation)
                                  }}
                                  placeholder="Bachelor of Science"
                                  className="border-0 p-1 text-sm"
                                />
                              </td>
                              <td className="border border-gray-300 px-3 py-2">
                                <Input
                                  value={edu.institution}
                                  onChange={(e) => {
                                    const newEducation = [...education]
                                    newEducation[index].institution = e.target.value
                                    setEducation(newEducation)
                                  }}
                                  placeholder="University of Punjab"
                                  className="border-0 p-1 text-sm"
                                />
                              </td>
                              <td className="border border-gray-300 px-3 py-2">
                                <Input
                                  value={edu.graduationYear}
                                  onChange={(e) => {
                                    const newEducation = [...education]
                                    newEducation[index].graduationYear = e.target.value
                                    setEducation(newEducation)
                                  }}
                                  placeholder="2022"
                                  className="border-0 p-1 text-sm"
                                />
                              </td>
                              <td className="border border-gray-300 px-3 py-2">
                                <Input
                                  value={edu.totalMarks}
                                  onChange={(e) => {
                                    const newEducation = [...education]
                                    newEducation[index].totalMarks = e.target.value
                                    setEducation(newEducation)
                                  }}
                                  placeholder="85%"
                                  className="border-0 p-1 text-sm"
                                />
                              </td>
                              <td className="border border-gray-300 px-3 py-2">
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => {
                                    const newEducation = education.filter((_, i) => i !== index)
                                    setEducation(newEducation)
                                  }}
                                  className="text-xs px-2 py-1"
                                >
                                  Remove
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Certifications</CardTitle>
                  <Button onClick={addCertificate} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Certificate
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {certificates.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No certificates added yet</p>
                  )}
                  {certificates.map((cert, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Certificate Name</label>
                          <Input
                            value={cert.name}
                            onChange={(e) => {
                              const newCertificates = [...certificates]
                              newCertificates[index].name = e.target.value
                              setCertificates(newCertificates)
                            }}
                            placeholder="AWS Certified Solutions Architect"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Organization</label>
                          <Input
                            value={cert.organization}
                            onChange={(e) => {
                              const newCertificates = [...certificates]
                              newCertificates[index].organization = e.target.value
                              setCertificates(newCertificates)
                            }}
                            placeholder="Amazon Web Services"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Issue Date</label>
                          <Input
                            value={cert.issueDate}
                            onChange={(e) => {
                              const newCertificates = [...certificates]
                              newCertificates[index].issueDate = e.target.value
                              setCertificates(newCertificates)
                            }}
                            placeholder="Jan 2023"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Duration (Optional)</label>
                          <Input
                            value={cert.duration}
                            onChange={(e) => {
                              const newCertificates = [...certificates]
                              newCertificates[index].duration = e.target.value
                              setCertificates(newCertificates)
                            }}
                            placeholder="6 months"
                          />
                        </div>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          const newCertificates = certificates.filter((_, i) => i !== index)
                          setCertificates(newCertificates)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Skills</CardTitle>
                  <Button onClick={addSkill} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Skill
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skills.length === 0 && <p className="text-gray-500 text-center py-4">No skills added yet</p>}
                  {skills.map((skill, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Skill Name</label>
                          <Input
                            value={skill.name}
                            onChange={(e) => {
                              const newSkills = [...skills]
                              newSkills[index].name = e.target.value
                              setSkills(newSkills)
                            }}
                            placeholder="JavaScript"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Skill Level</label>
                          <Input
                            value={skill.level}
                            onChange={(e) => {
                              const newSkills = [...skills]
                              newSkills[index].level = e.target.value
                              setSkills(newSkills)
                            }}
                            placeholder="Intermediate"
                          />
                        </div>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          const newSkills = skills.filter((_, i) => i !== index)
                          setSkills(newSkills)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Additional Sections</CardTitle>
                  <Button onClick={() => setCustomSections([...customSections, { title: "", content: "" }])} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Section
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {customSections.length === 0 && (
                    <p className="text-gray-500 text-center py-4">
                      Add custom sections like Hobbies, References, Certifications, etc.
                    </p>
                  )}
                  {customSections.map((section, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">Section Title</label>
                        <Input
                          value={section.title}
                          onChange={(e) => {
                            const newSections = [...customSections]
                            newSections[index].title = e.target.value
                            setCustomSections(newSections)
                          }}
                          placeholder="e.g., Hobbies, References"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Content</label>
                        <Textarea
                          value={section.content}
                          onChange={(e) => {
                            const newSections = [...customSections]
                            newSections[index].content = e.target.value
                            setCustomSections(newSections)
                          }}
                          placeholder="Enter the content for this section"
                          rows={3}
                        />
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          const newSections = customSections.filter((_, i) => i !== index)
                          setCustomSections(newSections)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Preview Panel */}
          <div className={`${activeTab === "preview" ? "lg:col-span-3" : "lg:col-span-1"}`}>
            <div className="sticky top-24">
              <Card className="bg-white shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Resume Preview</CardTitle>
                    <p className="text-sm text-gray-600">ATS-Optimized Format</p>
                  </div>
                  <Button onClick={downloadPDF} className="bg-blue-600 hover:bg-blue-700">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </CardHeader>

                <CardContent className="p-8 min-h-[800px] bg-white">
                  {/* Header */}
                  <div className="text-center border-b-2 border-gray-200 pb-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{personalInfo.fullName || "Your Name"}</h1>
                    <div className="text-sm text-gray-600 mb-2">
                      {personalInfo.email && personalInfo.phone && (
                        <div>
                          {personalInfo.email} | {personalInfo.phone}
                        </div>
                      )}
                      {personalInfo.email && !personalInfo.phone && <div>{personalInfo.email}</div>}
                      {!personalInfo.email && personalInfo.phone && <div>{personalInfo.phone}</div>}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      {personalInfo.address && (
                        <div>
                          <span className="text-blue-600 font-medium">Address:</span> {personalInfo.address}
                        </div>
                      )}
                      {personalInfo.idCard && (
                        <div>
                          <span className="text-blue-600 font-medium">ID Card:</span> {personalInfo.idCard}
                        </div>
                      )}
                      {personalInfo.portfolio && (
                        <div>
                          <span className="text-blue-600 font-medium">Portfolio:</span>{" "}
                          <span className="text-blue-600">{personalInfo.portfolio}</span>
                        </div>
                      )}
                      {personalInfo.linkedin && (
                        <div>
                          <span className="text-blue-600 font-medium">LinkedIn:</span>{" "}
                          <span className="text-blue-600">{personalInfo.linkedin}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Objective */}
                  {objective && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-blue-600 mb-2 border-b border-gray-300 pb-1">
                        PROFESSIONAL OBJECTIVE
                      </h2>
                      <p className="text-gray-700 text-sm leading-relaxed">{objective}</p>
                    </div>
                  )}

                  {/* Experience */}
                  {experiences.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-blue-600 mb-3 border-b border-gray-300 pb-1">
                        WORK EXPERIENCE
                      </h2>
                      <div className="space-y-4">
                        {experiences.map((exp, index) => (
                          <div key={index}>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="font-semibold text-gray-900">{exp.jobTitle}</h3>
                              <span className="text-sm text-gray-600">
                                {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                              </span>
                            </div>
                            <div className="text-sm text-gray-700 mb-2">
                              {exp.company} • {exp.location}
                            </div>
                            {exp.description && (
                              <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {education.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-blue-600 mb-3 border-b border-gray-300 pb-1">EDUCATION</h2>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300 text-sm">
                          <thead>
                            <tr className="bg-blue-50">
                              <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-700">
                                Degree
                              </th>
                              <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-700">
                                Institute
                              </th>
                              <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-700">
                                Graduation Year
                              </th>
                              <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-700">
                                Total Marks
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {education.map((edu, index) => (
                              <tr key={index} className="hover:bg-gray-50">
                                <td className="border border-gray-300 px-3 py-2 text-gray-900">{edu.degree}</td>
                                <td className="border border-gray-300 px-3 py-2 text-gray-700">{edu.institution}</td>
                                <td className="border border-gray-300 px-3 py-2 text-gray-700">{edu.graduationYear}</td>
                                <td className="border border-gray-300 px-3 py-2 text-gray-700">{edu.totalMarks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {certificates.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-blue-600 mb-3 border-b border-gray-300 pb-1">
                        CERTIFICATIONS
                      </h2>
                      <div className="space-y-3">
                        {certificates.map((cert, index) => (
                          <div key={index}>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                              <span className="text-sm text-gray-600">{cert.issueDate}</span>
                            </div>
                            <div className="text-sm text-gray-700">
                              {cert.organization}
                              {cert.duration && ` • Duration: ${cert.duration}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {skills.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-blue-600 mb-3 border-b border-gray-300 pb-1">SKILLS</h2>
                      <div className="space-y-1">
                        {skills.map((skill, index) => (
                          <div key={index} className="flex items-center text-sm text-gray-700">
                            <span className="mr-2">•</span>
                            <span>{skill.name}</span>
                            <span className="ml-auto">{skill.level}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Custom Sections */}
                  {customSections.map(
                    (section, index) =>
                      section.title &&
                      section.content && (
                        <div key={index} className="mb-6">
                          <h2 className="text-lg font-bold text-blue-600 mb-3 border-b border-gray-300 pb-1">
                            {section.title.toUpperCase()}
                          </h2>
                          <p className="text-sm text-gray-700 leading-relaxed">{section.content}</p>
                        </div>
                      ),
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
