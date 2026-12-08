// Define types for job data
interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  postedDate: string;
  deadline: string;
  description: string;
  responsibilities?: string[];
  qualifications?: string[];
  experience?: string[];
  requirements: string[];
  applicationMethod?: {
    email: string;
    subject: string;
    phoneNumbers: string[];
    note?: string;
  };
}

// Define the structure of the job openings data
interface JobOpeningsDataType {
  overview: string;
  recruitmentProcess: string[];
  jobs: JobOpening[];
}

export const jobOpeningsData: JobOpeningsDataType = {
  overview:
    "At Naval Dockyard, we offer rewarding careers in the maritime industry. Join our team of skilled professionals working on challenging projects for naval and merchant clients. We value innovation, expertise and commitment to excellence.",

  recruitmentProcess: [
    "Application review by our HR team",
    "Initial phone or video screening interview",
    "Technical assessment or skills test (for technical positions)",
    "In-person interviews with the hiring manager and team",
    "Reference and background checks",
    "Job offer and onboarding",
  ],

  // Empty jobs array - all previous job data is commented out below
   
  jobs: [
{
  id: "draughtsman-001",
  title: "Draughtsman",
  department: "Design Office",
  location: "Lagos, Nigeria",
  type: "Full-time",
  postedDate: "February 20, 2026",
  deadline: "March 30, 2026",
  description:
    "Naval Dockyard Limited (NDL), a leading naval ship repair and construction facility, invites applications from suitably qualified candidates for the position of Draughtsman in its design office.",
  responsibilities: [
    "Prepare and update technical drawings for ship repair, maintenance, and modification.",
    "Produce basic structural, piping, and layout drawings for a ship.",
    "Convert sketches into accurate CAD drawings.",
    "Update existing drawings to reflect modifications and design changes.",
    "Support engineers with design and drafting requirements.",
  ],
  qualifications: [
    "Minimum of five (5) credits in O'Level results in Mathematics, English, and 3 relevant science subjects.",
    "National Diploma certificate in Mechanical Engineering, Marine Engineering, Naval Architecture, or related field is an added advantage.",
    "Note: HND and BSc will not be considered.",
  ],
  experience: [
    "At least 1 year of practical experience in drafting or ship design drawings.",
    "Experience in shipyards, workshops, or engineering environments is an advantage.",
  ],
  requirements: [
    "Basic proficiency in AutoCAD or similar drafting software.",
    "Computer application skills.",
    "Ability to read and understand engineering drawings.",
    "Attention to detail and accuracy.",
    "Willingness to learn and adapt in a technical environment.",
    "Minimum of five (5) O'Level credits including Mathematics and English.",
    "At least 1 year experience in drafting or ship design drawings.",
  ],
  applicationMethod: {
    email: "info@navaldockyardltd.com",
    subject: "Application for Draughtsman",
    phoneNumbers: ["+234 704 7000 236", "+234 903 9113 471"],
    note: "Only shortlisted candidates will be contacted.",
  },
},
]
};

// export const jobOpeningsData = {
//   overview:
//     "At Naval Dockyard, we offer rewarding careers in the maritime industry. Join our team of skilled professionals working on challenging projects for naval and merchant clients. We value innovation, expertise and commitment to excellence.",

//   recruitmentProcess: [
//     "Application review by our HR team",
//     "Initial phone or video screening interview",
//     "Technical assessment or skills test (for technical positions)",
//     "In-person interviews with the hiring manager and team",
//     "Reference and background checks",
//     "Job offer and onboarding",
//   ],


// A job is closed once its deadline day has fully passed. Jobs without a parseable deadline stay open.
export const isJobClosed = (job: { deadline?: string }): boolean => {
  if (!job.deadline) return false;
  const deadline = new Date(job.deadline).getTime();
  if (Number.isNaN(deadline)) return false;
  return Date.now() > deadline + 24 * 60 * 60 * 1000;
};
