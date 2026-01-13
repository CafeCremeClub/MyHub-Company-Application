import { Industry } from '@/types/mission/Industry';
import { Skill } from '@/types/mission/Skill';
import {Job} from "@/types/onboarding/Job";

export interface Application {
  id: string;
  firstname: string;
  lastname: string;
  profession: string;
  email: string;
  phone: string;
  tjm: string;
  expertise: string;
  industry: Industry[];
  desiredJobs: Job[];
  cv: string;
  bio: string | null;
  skills: Skill[] | null;
  note: string;
}
