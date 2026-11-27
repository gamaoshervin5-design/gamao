export interface EducationItem {
  id: string;
  schoolName: string;
  degreeOrProgram?: string;
  academicYear: string;
}

/**
 * Editable education timeline entries.
 */
export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "wvsu-lambunao",
    schoolName: "West Visayas State University - Lambunao Campus",
    degreeOrProgram: "Bachelor of Science in Information Technology",
    academicYear: "2023 - Present",
  },
  {
    id: "lambunao-nhs-shs",
    schoolName: "Lambunao National High School - SHS",
    degreeOrProgram: "Information and Communications Technology - TVL Track",
    academicYear: "2021 - 2023",
  },
  {
    id: "abangay-nhs",
    schoolName: "Abangay National High School",
    academicYear: "2017 - 2021",
  },
  {
    id: "coto-elementary",
    schoolName: "Coto Elementary School",
    academicYear: "2011 - 2017",
  },
];
