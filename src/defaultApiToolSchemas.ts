import { z } from "zod";

/** Shared: job listing shape used by get_top_jobs and perform_job_search.
 *  Fields are lenient — the API may return `title` instead of `job_title`,
 *  include extra fields like `company_logo` / `fit_score`, or omit others. */
export const JobPostingSchema = z
  .object({
    job_title: z.string().optional(),
    title: z.string().optional(),
    url: z.string().optional(),
    description: z.string().optional(),
    posting_date: z.string().optional(),
    company: z.string(),
    location: z.string().optional(),
    skills: z.array(z.string()).optional(),
    company_logo: z.string().nullable().optional(),
    fit_score: z.union([z.string(), z.number()]).nullable().optional(),
    fit_explanation: z.string().nullable().optional(),
    salary_range_low: z.number().nullable().optional(),
    salary_range_high: z.number().nullable().optional(),
    salary_unit: z.string().nullable().optional(),
    employment_type: z.union([z.string(), z.array(z.string())]).nullable().optional(),
    id: z.union([z.string(), z.number()]).optional(),
  })
  .refine((d) => typeof d.job_title === 'string' || typeof d.title === 'string', {
    message: 'Needs at least job_title or title',
  });

export type JobPosting = z.infer<typeof JobPostingSchema>;

// --- get_user_info ---

export const GetUserInfoResponseSchema = z.object({
  address: z.string().nullable().optional(),
  email: z.string(),
  first_name: z.string(),
  job_seeking_info: z.record(z.string(), z.unknown()),
  last_name: z.string(),
  linkedin_url: z.string().nullable().optional(),
  name: z.string(),
  phone: z.string().nullable().optional(),
});

export type GetUserInfoResponse = z.infer<typeof GetUserInfoResponseSchema>;

// --- get_candidate_resume ---

export const ResumeContactInfoSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  links: z.array(z.string()),
});

export const ResumeWorkExperienceItemSchema = z.object({
  position_title: z.string(),
  company_name: z.string(),
  start_date: z.string(),
  end_date: z.string(),
  bullet_points: z.array(z.string()),
});

export const ResumeEducationItemSchema = z.object({
  institution_name: z.string(),
  degree: z.string(),
  end_date: z.string(),
  start_date: z.string(),
  summary: z.string(),
});

export const GetCandidateResumeResponseSchema = z.object({
  contact_info: ResumeContactInfoSchema,
  work_experience: z.array(ResumeWorkExperienceItemSchema),
  education: z.array(ResumeEducationItemSchema),
  skills: z.array(z.string()),
  summary: z.string(),
});

export type GetCandidateResumeResponse = z.infer<
  typeof GetCandidateResumeResponseSchema
>;

/** Alias for `get_resume()` — same response shape as get_candidate_resume */
export const GetResumeResponseSchema = GetCandidateResumeResponseSchema;
export type GetResumeResponse = GetCandidateResumeResponse;

// --- get_candidate_job_search_criteria ---

export const GetCandidateJobSearchCriteriaResponseSchema = z.object({
  desired_positions: z.string(),
  income_range: z.string(),
  preferred_locations: z.string(),
  work_environments: z.string(),
  job_type: z.string(),
});

export type GetCandidateJobSearchCriteriaResponse = z.infer<
  typeof GetCandidateJobSearchCriteriaResponseSchema
>;

// --- get_top_jobs ---

export const GetTopJobsResponseSchema = z.object({
  jobs: z.array(JobPostingSchema),
});

export type GetTopJobsResponse = z.infer<typeof GetTopJobsResponseSchema>;

/** Shared optional filters for job listing tools */
export const JobListingFiltersSchema = z.object({
  advanced_organization_filter: z.string().nullable().optional(),
  description_filter: z.string().nullable().optional(),
  location_filter: z.string().nullable().optional(),
  offset: z.number().int().nullable().optional(),
});

export const GetTopJobsArgsSchema = z.object({
  unique: z.boolean(),
  advanced_title_filter: z.string(),
  ...JobListingFiltersSchema.shape,
});

// --- save_job_fit ---

export const SaveJobFitDetailedFitAssessmentSchema = z.object({
  emoji: z.string(),
  category: z.string(),
  explanation: z.string(),
});

export const SaveJobFitFitSummarySchema = z.object({
  overall_fit_assessment: z.string(),
  detailed_fit_assessment: z.array(SaveJobFitDetailedFitAssessmentSchema),
});

export const SaveJobFitArgsSchema = z.object({
  job_id: z.string(),
  fit_summary: SaveJobFitFitSummarySchema,
});

export const SaveJobFitResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
});

export type SaveJobFitArgs = z.infer<typeof SaveJobFitArgsSchema>;
export type SaveJobFitResponse = z.infer<typeof SaveJobFitResponseSchema>;

// --- perform_job_search ---

export const PerformJobSearchArgsSchema = z.object({
  search_id: z.string(),
  raw_query_text: z.string(),
  advanced_title_filter: z.string(),
  unique: z.boolean(),
  ...JobListingFiltersSchema.shape,
});

export const PerformJobSearchResponseSchema = z.object({
  jobs: z.array(JobPostingSchema),
});

export type PerformJobSearchArgs = z.infer<typeof PerformJobSearchArgsSchema>;
export type PerformJobSearchResponse = z.infer<
  typeof PerformJobSearchResponseSchema
>;

// --- update_suggested_jobs ---

export const UpdateSuggestedJobsArgsSchema = z.object({
  unique: z.boolean(),
  advanced_title_filter: z.string(),
  ...JobListingFiltersSchema.shape,
});

export const UpdateSuggestedJobsResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  jobs_updated_count: z.number().int(),
});

export type UpdateSuggestedJobsArgs = z.infer<
  typeof UpdateSuggestedJobsArgsSchema
>;
export type UpdateSuggestedJobsResponse = z.infer<
  typeof UpdateSuggestedJobsResponseSchema
>;

// --- save_job_skills ---

export const SaveJobSkillsSkillItemSchema = z.object({
  name: z.string(),
  userHasSkill: z.boolean(),
  explanation: z.string(),
});

export const SaveJobSkillsArgsSchema = z.object({
  job_id: z.string(),
  skills: z.array(SaveJobSkillsSkillItemSchema),
});

export const SaveJobSkillsResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
});

export type SaveJobSkillsArgs = z.infer<typeof SaveJobSkillsArgsSchema>;
export type SaveJobSkillsResponse = z.infer<typeof SaveJobSkillsResponseSchema>;

// --- create_resume ---

export const CreateResumeArgsSchema = z.object({
  name: z.string(),
  action: z.enum(["create", "modify"]),
  docId: z.string(),
  content: z.string(),
});

export const CreateResumeResponseSchema = z.object({
  status: z.string(),
  docId: z.string(),
  message: z.string(),
});

export type CreateResumeArgs = z.infer<typeof CreateResumeArgsSchema>;
export type CreateResumeResponse = z.infer<typeof CreateResumeResponseSchema>;

// --- create_cover_letter ---

export const CreateCoverLetterArgsSchema = z.object({
  name: z.string(),
  action: z.enum(["create", "modify"]),
  docId: z.string(),
  content: z.string(),
});

export const CreateCoverLetterResponseSchema = z.object({
  status: z.string(),
  docId: z.string(),
  message: z.string(),
});

export type CreateCoverLetterArgs = z.infer<typeof CreateCoverLetterArgsSchema>;
export type CreateCoverLetterResponse = z.infer<
  typeof CreateCoverLetterResponseSchema
>;

// --- extract_sections ---

export const ExtractSectionsSectionInputSchema = z.object({
  name: z.string(),
  content: z.string(),
});

export const ExtractSectionsArgsSchema = z.object({
  document_id: z.string(),
  sections: z.array(ExtractSectionsSectionInputSchema),
});

export const ExtractedSectionSchema = z.object({
  name: z.string(),
  content: z.string(),
});

export const ExtractSectionsResponseSchema = z.object({
  status: z.string(),
  extracted_sections: z.array(ExtractedSectionSchema),
});

export type ExtractSectionsArgs = z.infer<typeof ExtractSectionsArgsSchema>;
export type ExtractSectionsResponse = z.infer<typeof ExtractSectionsResponseSchema>;

// --- extract_cover_letter_sections ---

export const ExtractCoverLetterSectionsHeadingInputSchema = z.object({
  name: z.string(),
  company: z.string(),
});

export const ExtractCoverLetterSectionsArgsSchema = z.object({
  document_id: z.string(),
  name: z.string(),
  address: z.string(),
  phone: z.string(),
  email: z.string(),
  heading: ExtractCoverLetterSectionsHeadingInputSchema,
  body: z.string(),
  greeting: z.string(),
  closing: z.string(),
  date: z.string(),
});

export const ExtractCoverLetterSectionsHeadingOutputSchema = z.object({
  name: z.string(),
  company: z.string(),
  address: z.string(),
  email: z.string(),
  phone: z.string(),
});

export const ExtractCoverLetterSectionsResponseSchema = z.object({
  document_id: z.string(),
  name: z.string(),
  address: z.string(),
  phone: z.string(),
  email: z.string(),
  heading: ExtractCoverLetterSectionsHeadingOutputSchema,
  body: z.string(),
  greeting: z.string(),
  closing: z.string(),
  date: z.string(),
});

export type ExtractCoverLetterSectionsArgs = z.infer<
  typeof ExtractCoverLetterSectionsArgsSchema
>;
export type ExtractCoverLetterSectionsResponse = z.infer<
  typeof ExtractCoverLetterSectionsResponseSchema
>;

// --- extract_resume_sections ---

export const ExtractResumeSectionsExperienceInputSchema = z.object({
  position_title: z.string(),
  company_name: z.string(),
  bullet_points: z.string(),
  start_date: z.string(),
  end_date: z.string(),
});

export const ExtractResumeSectionsEducationInputSchema = z.object({
  institution_name: z.string(),
  degree: z.string(),
  end_date: z.string().optional(),
  start_date: z.string().optional(),
  summary: z.string().optional(),
});

export const ExtractResumeSectionsSectionInputSchema = z.object({
  name: z.string(),
  section_type: z.enum(["experience", "education", "text", "list"]),
  experience: z.array(ExtractResumeSectionsExperienceInputSchema).optional(),
  education: z.array(ExtractResumeSectionsEducationInputSchema).optional(),
  content: z.string().optional(),
});

export const ExtractResumeSectionsArgsSchema = z.object({
  document_id: z.string(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  links: z.array(z.string()),
  tagline: z.string(),
  sections: z.array(ExtractResumeSectionsSectionInputSchema),
});

export const ResumeSectionEducationItemSchema = z.object({
  institution_name: z.string(),
  degree: z.string(),
  end_date: z.string().nullable().optional(),
  start_date: z.string().nullable().optional(),
  summary: z.string().nullable().optional(),
});

export const ResumeSectionExperienceItemSchema = z.object({
  position_title: z.string(),
  company_name: z.string(),
  bullet_points: z.string(),
  end_date: z.string().nullable().optional(),
  start_date: z.string().nullable().optional(),
});

export const ResumeSectionSchema = z.object({
  name: z.string(),
  section_type: z.enum(["experience", "education", "text", "list"]),
  content: z.string().nullable().optional(),
  education: z.array(ResumeSectionEducationItemSchema).nullable().optional(),
  experience: z.array(ResumeSectionExperienceItemSchema).nullable().optional(),
});

export const ExtractResumeSectionsResponseSchema = z.object({
  document_id: z.string(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  links: z.array(z.string()),
  tagline: z.string(),
  sections: z.array(ResumeSectionSchema),
});

export type ExtractResumeSectionsArgs = z.infer<
  typeof ExtractResumeSectionsArgsSchema
>;
export type ExtractResumeSectionsResponse = z.infer<
  typeof ExtractResumeSectionsResponseSchema
>;

// --- get_udemy_courses / update_suggested_courses (shared literals) ---

export const UdemyCourseFeatureSchema = z.enum([
  "has_certificate",
  "has_lifetime_access",
  "has_assignments",
]);

export const UdemyInstructionalLevelSchema = z.enum([
  "all",
  "beginner",
  "intermediate",
  "expert",
]);

export const UdemyLocaleSchema = z.enum([
  "en_US",
  "de_DE",
  "es_ES",
  "fr_FR",
  "id_ID",
  "it_IT",
  "ja_JP",
  "ko_KR",
  "nl_NL",
  "pl_PL",
  "pt_BR",
  "ro_RO",
  "ru_RU",
  "th_TH",
  "tr_TR",
  "vi_VN",
  "zh_CN",
  "zh_TW",
]);

export const UdemyRatingsFilterSchema = z.enum([
  "3.0_and_up",
  "3.5_and_up",
  "4.0_and_up",
  "4.5_and_up",
]);

// --- get_udemy_courses ---

/** Lenient course schema — accepts string|number for price/rating fields
 *  and makes most fields optional to tolerate partial payloads. */
export const UdemyCourseSchema = z.object({
  id: z.union([z.number(), z.string()]).optional(),
  title: z.string(),
  url: z.string().optional(),
  price: z.union([z.string(), z.number()]).nullable().optional(),
  sale_price: z.union([z.string(), z.number()]).nullable().optional(),
  currency: z.string().optional(),
  provider: z.string(),
  duration: z.string().optional(),
  level: z.string().optional(),
  rating: z.union([z.string(), z.number()]).nullable().optional(),
  num_reviews: z.number().int().optional(),
  description: z.string().optional(),
  instructors: z.array(z.string()).optional(),
  /** Response may list known Udemy feature flags; allow any string for forward compatibility */
  features: z.array(z.string()).optional(),
});

export type UdemyCourse = z.infer<typeof UdemyCourseSchema>;

export const GetUdemyCoursesArgsSchema = z.object({
  search_id: z.string(),
  raw_query_text: z.string(),
  text: z.string(),
  features: z.array(UdemyCourseFeatureSchema).nullable().optional(),
  instructional_level: z
    .array(UdemyInstructionalLevelSchema)
    .nullable()
    .optional(),
  lang: z.array(z.string()).nullable().optional(),
  locale: UdemyLocaleSchema.nullable().optional(),
  page: z.number().int().nullable().optional(),
  page_size: z.number().int().nullable().optional(),
  ratings: UdemyRatingsFilterSchema.nullable().optional(),
  subtitles_lang: z.array(z.string()).nullable().optional(),
});

export const GetUdemyCoursesResponseSchema = z.object({
  courses: z.array(UdemyCourseSchema),
});

export type GetUdemyCoursesArgs = z.infer<typeof GetUdemyCoursesArgsSchema>;
export type GetUdemyCoursesResponse = z.infer<
  typeof GetUdemyCoursesResponseSchema
>;

// --- update_suggested_courses ---

export const UpdateSuggestedCoursesArgsSchema = z.object({
  relevant_skills_csv: z.string(),
  features: z.array(UdemyCourseFeatureSchema).nullable().optional(),
  instructional_level: z
    .array(UdemyInstructionalLevelSchema)
    .nullable()
    .optional(),
  lang: z.array(z.string()).nullable().optional(),
  locale: UdemyLocaleSchema.nullable().optional(),
  page: z.number().int().nullable().optional(),
  page_size: z.number().int().nullable().optional(),
  ratings: UdemyRatingsFilterSchema.nullable().optional(),
  search_id: z.string().nullable().optional(),
  subtitles_lang: z.array(z.string()).nullable().optional(),
});

export const UpdateSuggestedCoursesResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  courses_updated_count: z.number().int(),
});

export type UpdateSuggestedCoursesArgs = z.infer<
  typeof UpdateSuggestedCoursesArgsSchema
>;
export type UpdateSuggestedCoursesResponse = z.infer<
  typeof UpdateSuggestedCoursesResponseSchema
>;

// --- interview_analysis ---

export const InterviewAnalysisPerQuestionFeedbackSchema = z.object({
  question: z.string(),
  answer: z.string(),
  ratingOutOf5: z.number(),
  feedback: z.string(),
  suggestedImprovements: z.string(),
  exampleResponse: z.string(),
});

export const InterviewAnalysisArgsSchema = z.object({
  interview_id: z.string(),
  per_question_feedback: z.array(InterviewAnalysisPerQuestionFeedbackSchema),
  overall_summary: z.string(),
});

export const InterviewAnalysisResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
});

export type InterviewAnalysisArgs = z.infer<typeof InterviewAnalysisArgsSchema>;
export type InterviewAnalysisResponse = z.infer<
  typeof InterviewAnalysisResponseSchema
>;

// --- Get_Current_DateTime ---

export const GetCurrentDateTimeResponseSchema = z.object({
  current_datetime: z.string(),
});

export type GetCurrentDateTimeResponse = z.infer<
  typeof GetCurrentDateTimeResponseSchema
>;

// --- Get_Salary_Data ---

export const GetSalaryDataArgsSchema = z.object({
  job_title: z.string(),
  location: z.string(),
});

export const GetSalaryDataResponseSchema = z.object({
  job_title: z.string(),
  location: z.string().optional(),
  min_salary: z.union([z.string(), z.number()]).optional(),
  avg_salary: z.union([z.string(), z.number()]).optional(),
  max_salary: z.union([z.string(), z.number()]).optional(),
  currency: z.string().optional(),
});

export type GetSalaryDataArgs = z.infer<typeof GetSalaryDataArgsSchema>;
export type GetSalaryDataResponse = z.infer<typeof GetSalaryDataResponseSchema>;

// --- Web_Search ---

export const WebSearchArgsSchema = z.object({
  search_text: z.string(),
  exact_terms: z.string().nullable().optional(),
  exclude_terms: z.string().nullable().optional(),
  page: z.number().int().nullable().optional(),
});

export const WebSearchResultItemSchema = z.object({
  title: z.string(),
  url: z.string().optional(),
  snippet: z.string().optional(),
  content: z.string().optional(),
});

export type WebSearchResultItem = z.infer<typeof WebSearchResultItemSchema>;

export const WebSearchResponseSchema = z.object({
  results: z.array(WebSearchResultItemSchema),
});

export type WebSearchArgs = z.infer<typeof WebSearchArgsSchema>;
export type WebSearchResponse = z.infer<typeof WebSearchResponseSchema>;

// --- Card schemas (parse + transform to normalized UI shapes) ---

export const JobCardSchema = JobPostingSchema.transform((d) => ({
  kind: 'job' as const,
  title: (d.job_title ?? d.title) as string,
  company: d.company,
  location: d.location ?? '',
  companyLogo: d.company_logo || undefined,
  fitScore: d.fit_score != null ? String(d.fit_score) : undefined,
  url: d.url || undefined,
  skills: d.skills,
}));

export type JobCardData = z.infer<typeof JobCardSchema>;

export const CourseCardSchema = UdemyCourseSchema.transform((d) => {
  const currency = d.currency ?? '';
  const price =
    d.sale_price != null && d.sale_price !== 0
      ? `${currency} ${d.sale_price}`.trim()
      : d.price != null
        ? `${currency} ${d.price}`.trim()
        : undefined;

  return {
    kind: 'course' as const,
    title: d.title,
    provider: d.provider,
    level: d.duration ?? d.level ?? '',
    rating: d.rating != null ? String(d.rating) : undefined,
    price,
    url: d.url || undefined,
  };
});

export type CourseCardData = z.infer<typeof CourseCardSchema>;

export const SalaryCardSchema = GetSalaryDataResponseSchema.transform((d) => ({
  kind: 'salary' as const,
  jobTitle: d.job_title,
  location: d.location ?? '',
  minSalary: d.min_salary != null ? String(d.min_salary) : 'n/a',
  avgSalary: d.avg_salary != null ? String(d.avg_salary) : 'n/a',
  maxSalary: d.max_salary != null ? String(d.max_salary) : 'n/a',
  currency: d.currency ?? '',
}));

export type SalaryCardData = z.infer<typeof SalaryCardSchema>;

export const WebSearchCardSchema = WebSearchResultItemSchema.transform((d) => ({
  kind: 'web_search' as const,
  title: d.title,
  url: d.url || undefined,
  snippet: d.snippet || d.content || undefined,
}));

export type WebSearchCardData = z.infer<typeof WebSearchCardSchema>;

export type CardData =
  | JobCardData
  | CourseCardData
  | SalaryCardData
  | WebSearchCardData
