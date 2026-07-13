import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LucideMoreVertical,
  LucideSearch,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideSlidersHorizontal,
} from '@lucide/angular';

export interface Resume {
  name: string;
  location: string;
  role: string;
  date: string;
  score: number;
  avatarBg: string;
  avatarText: string;
  resumeLink: string;
}

@Component({
  selector: 'app-resumes-component',
  imports: [
    CommonModule,
    FormsModule,
    LucideMoreVertical,
    LucideSearch,
    LucideChevronDown,
    LucideChevronLeft,
    LucideChevronRight,
    LucideSlidersHorizontal,
  ],
  templateUrl: './resumes-component.html',
  styleUrl: './resumes-component.css',
})
export class ResumesComponent {
  resumes: Resume[] = [
    {
      name: 'Jameson Dunaway',
      location: 'San Francisco, CA',
      role: 'Senior Product Designer',
      date: 'Oct 24, 2023',
      score: 92,
      avatarBg: 'bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
      avatarText: 'JD',
      resumeLink: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    },
    {
      name: 'Elena Sokolov',
      location: 'London, UK',
      role: 'Staff Frontend Engineer',
      date: 'Oct 23, 2023',
      score: 85,
      avatarBg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
      avatarText: 'ES',
      resumeLink: 'https://www.africau.edu/images/default/sample.pdf',
    },
    {
      name: 'Marcus Bennett',
      location: 'Austin, TX',
      role: 'HR Manager',
      date: 'Oct 22, 2023',
      score: 64,
      avatarBg: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
      avatarText: 'MB',
      resumeLink:
        'https://www.learningcontainer.com/wp-content/uploads/2019/09/sample-pdf-file.pdf',
    },
    {
      name: 'Sarah Jenkins',
      location: 'New York, NY',
      role: 'Product Manager',
      date: 'Oct 20, 2023',
      score: 88,
      avatarBg: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
      avatarText: 'SJ',
      resumeLink: 'https://www.w3.org/TR/PNG/iso_8859-1.txt',
    },
    {
      name: 'David Chen',
      location: 'Seattle, WA',
      role: 'Software Engineer',
      date: 'Oct 19, 2023',
      score: 72,
      avatarBg: 'bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
      avatarText: 'DC',
      resumeLink:
        'https://www.learningcontainer.com/wp-content/uploads/2020/04/sample-text-file.txt',
    },
    {
      name: 'Aisha Rahman',
      location: 'Chicago, IL',
      role: 'UX Researcher',
      date: 'Oct 18, 2023',
      score: 91,
      avatarBg: 'bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300',
      avatarText: 'AR',
      resumeLink: 'https://www.orimi.com/pdf-test.pdf',
    },
    {
      name: 'Robert Taylor',
      location: 'Denver, CO',
      role: 'DevOps Engineer',
      date: 'Oct 15, 2023',
      score: 55,
      avatarBg: 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
      avatarText: 'RT',
      resumeLink: 'https://filesamples.com/samples/document/txt/sample1.txt',
    },
  ];

  searchQuery: string = '';
  selectedScoreFilter: string = 'all';
  currentPage: number = 1;
  pageSize: number = 3;
  showDropdown: boolean = false;

  getFilteredResumes(): Resume[] {
    return this.resumes.filter((resume) => {
      const matchesSearch =
        resume.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        resume.role.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        resume.location.toLowerCase().includes(this.searchQuery.toLowerCase());
      let matchesScore = true;
      if (this.selectedScoreFilter === 'high') {
        matchesScore = resume.score >= 85;
      } else if (this.selectedScoreFilter === 'medium') {
        matchesScore = resume.score >= 70 && resume.score < 85;
      } else if (this.selectedScoreFilter === 'low') {
        matchesScore = resume.score < 70;
      }

      return matchesSearch && matchesScore;
    });
  }

  getPaginatedResumes(): Resume[] {
    const filtered = this.getFilteredResumes();
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return filtered.slice(startIndex, startIndex + this.pageSize);
  }

  getTotalPages(): number[] {
    const filteredCount = this.getFilteredResumes().length;
    const pagesCount = Math.ceil(filteredCount / this.pageSize) || 1;
    return Array.from({ length: pagesCount }, (_, i) => i + 1);
  }

  getStartIndex(): number {
    if (this.getFilteredResumes().length === 0) return 0;
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  getEndIndex(): number {
    const filteredCount = this.getFilteredResumes().length;
    const endIndex = this.currentPage * this.pageSize;
    return endIndex > filteredCount ? filteredCount : endIndex;
  }

  changePage(page: number) {
    const totalPages = this.getTotalPages().length;
    if (page >= 1 && page <= totalPages) {
      this.currentPage = page;
    }
  }

  nextPage() {
    this.changePage(this.currentPage + 1);
  }

  prevPage() {
    this.changePage(this.currentPage - 1);
  }

  setFilter(filter: string) {
    this.selectedScoreFilter = filter;
    this.currentPage = 1;
    this.showDropdown = false;
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  viewResume(resumeLink: string) {
    window.open(resumeLink, '_blank', 'noopener,noreferrer');
  }

  getFilterLabel(): string {
    switch (this.selectedScoreFilter) {
      case 'high':
        return 'High Scores (85+)';
      case 'medium':
        return 'Medium Scores (70-84)';
      case 'low':
        return 'Low Scores (<70)';
      default:
        return 'All Scores';
    }
  }
}
