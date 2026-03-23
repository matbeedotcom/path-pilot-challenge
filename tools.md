get_user_info()

get_resume()

get_candidate_job_search_criteria()

get_top_jobs(unique: bool, advanced_title_filter: str, advanced_organization_filter: str | None = None, description_filter: str | None = None, location_filter: str | None = None, offset: int | None = None)

save_job_fit(job_id: str, fit_summary: SaveJobFitFitSummary)

perform_job_search(search_id: str, raw_query_text: str, advanced_title_filter: str, unique: bool, advanced_organization_filter | None = None, description_filter: str | None = None, location_filter: str | None = None, offset: int | None = None)

update_suggested_jobs(unique: bool, advanced_title_filter: str, advanced_organization_filter: str | None = None, description_filter: str | None = None, location_filter: str | None = None, offset: int | None = None)

save_job_skills(job_id: str, skills: list[SaveJobSkillsSkills])

create_resume(name: str, action: Literal['create', 'modify'], docId: str, content: str)

create_cover_letter(name: str, action: Literal['create', 'modify'], docId: str, content: str)

extract_sections(document_id: str, sections: list[ExtractSectionsSections])

extract_cover_letter_sections(document_id: str, name: str, address: str, phone: str, email: str, heading: ExtractCoverLetterSectionsHeading, body: str, greeting: str, closing: str, date: str)

extract_resume_sections(document_id: str, name: str, email: str, phone: str, address: str, links: list[str], tagline: str, sections: list[ExtractResumeSectionsSections])

get_udemy_courses(search_id: str, raw_query_text: str, text: str, features: list[Literal['has_certificate', 'has_lifetime_access', 'has_assignments']] | None = None, instructional_level: list[Literal['all', 'beginner', 'intermediate', 'expert']] | None = None, lang: list[str] | None = None, locale: Literal['en_US', 'de_DE', 'es_ES', 'fr_FR', 'id_ID', 'it_IT', 'ja_JP', 'ko_KR', 'nl_NL', 'pl_PL', 'pt_BR', 'ro_RO', 'ru_RU', 'th_TH', 'tr_TR', 'vi_VN', 'zh_CN', 'zh_TW'] | None = None, page: int | None = None, page_size: int | None = None, ratings: Literal['3.0_and_up', '3.5_and_up', '4.0_and_up', '4.5_and_up'] | None = None, subtitles_lang: list[str] | None = None)

update_suggested_courses(relevant_skills_csv: str, features: list[Literal['has_certificate', 'has_lifetime_access', 'has_assignments']] | None = None, instructional_level: list[Literal['all', 'beginner', 'intermediate', 'expert']] | None = None, lang: list[str] | None = None, locale: Literal['en_US', 'de_DE', 'es_ES', 'fr_FR', 'id_ID', 'it_IT', 'ja_JP', 'ko_KR', 'nl_NL', 'pl_PL', 'pt_BR', 'ro_RO', 'ru_RU', 'th_TH', 'tr_TR', 'vi_VN', 'zh_CN', 'zh_TW'] | None = None, page: int | None = None, page_size: int | None = None, ratings: Literal['3.0_and_up', '3.5_and_up', '4.0_and_up', '4.5_and_up'] | None = None, search_id: str | None = None, subtitles_lang: list[str] | None = None)

interview_analysis(interview_id: str, per_question_feedback: list[InterviewAnalysisPerQuestionFeedback], overall_summary: str)

Get_Current_DateTime()

Get_Salary_Data(job_title: str, location: str)

Web_Search(search_text: str, exact_terms: str | None = None, exclude_terms: str | None = None, page: int | None = None)
