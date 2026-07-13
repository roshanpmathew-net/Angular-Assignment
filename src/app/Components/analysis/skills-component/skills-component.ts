import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideCheck, LucideCheckCircle, LucideAlertCircle } from '@lucide/angular';

@Component({
  selector: 'app-skills-component',
  imports: [CommonModule, LucideCheck, LucideCheckCircle, LucideAlertCircle],
  templateUrl: './skills-component.html',
  styleUrl: './skills-component.css',
})
export class SkillsComponent {
  matchedKeywords: string[] = ['SQL', 'AWS', 'TypeScript'];
  missingSkills: string[] = ['B2B SaaS Experience', 'Data Visualization', 'React.js Basics'];
  extraSkills: string[] = ['Java', 'JavaScript', 'MongoDBS', 'LangGraph'];

  suggestions = [
    {
      id: 1,
      title: 'Quantify Achievements',
      level: 'HIGH',
      desc: 'Add metric-driven results to your experience (e.g., "Increased revenue by 20%").',
    },
    {
      id: 2,
      title: 'Simplify Header Formatting',
      level: 'MEDIUM',
      desc: 'Remove complex tables or graphics in the header for better parsing.',
    },
    {
      id: 3,
      title: 'Add Missing Keywords',
      level: 'HIGH',
      desc: 'Include relevant skills and technologies from the job description where applicable.',
    },
    // {
    //   id: 4,
    //   title: 'Tailor Your Professional Summary',
    //   level: 'HIGH',
    //   desc: 'Customize your summary to align with the target role and highlight relevant expertise.',
    // },
    // {
    //   id: 5,
    //   title: 'Use Standard Section Titles',
    //   level: 'MEDIUM',
    //   desc: 'Use headings like "Experience", "Education", and "Skills" for better ATS recognition.',
    // },
    // {
    //   id: 6,
    //   title: 'Strengthen Action Verbs',
    //   level: 'MEDIUM',
    //   desc: 'Start bullet points with strong action verbs such as Designed, Developed, Optimized, or Led.',
    // },
    // {
    //   id: 7,
    //   title: 'Improve Skills Section',
    //   level: 'HIGH',
    //   desc: 'Group technical skills into categories such as Languages, Frameworks, Databases, and Tools.',
    // },
  ];

  sectionStatus = [
    { name: 'Summary', status: 'pass' },
    { name: 'Experience', status: 'pass' },
    { name: 'Education', status: 'pass' },
    { name: 'Certifications', status: 'fail' },
  ];

  compatibilityChecklist = [
    { name: 'Contact Info', status: 'pass' },
    { name: 'File Type (PDF)', status: 'pass' },
    { name: 'Section Headers', status: 'warning' },
  ];
}
