CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  age INTEGER,
  gender TEXT,
  height_cm NUMERIC,
  weight_kg NUMERIC,
  fitness_goal TEXT,
  activity_level TEXT,
  avatar_url TEXT,
  location_lat NUMERIC,
  location_lng NUMERIC,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE public.trainers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  bio TEXT,
  experience_years INTEGER,
  rating NUMERIC DEFAULT 4.5,
  image_url TEXT,
  certifications TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.trainers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Trainers are publicly viewable" ON public.trainers FOR SELECT USING (true);

CREATE TABLE public.diet_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  plan_data JSONB NOT NULL DEFAULT '{}',
  calories_target INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own diet plans" ON public.diet_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own diet plans" ON public.diet_plans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own diet plans" ON public.diet_plans FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own diet plans" ON public.diet_plans FOR DELETE USING (auth.uid() = user_id);

CREATE TRIGGER update_diet_plans_updated_at BEFORE UPDATE ON public.diet_plans
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.workout_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  plan_data JSONB NOT NULL DEFAULT '{}',
  difficulty TEXT,
  duration_minutes INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own workout plans" ON public.workout_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own workout plans" ON public.workout_plans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own workout plans" ON public.workout_plans FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own workout plans" ON public.workout_plans FOR DELETE USING (auth.uid() = user_id);

CREATE TRIGGER update_workout_plans_updated_at BEFORE UPDATE ON public.workout_plans
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.progress_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  weight_kg NUMERIC,
  body_fat_pct NUMERIC,
  notes TEXT,
  workout_completed BOOLEAN DEFAULT false,
  logged_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.progress_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own progress" ON public.progress_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON public.progress_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON public.progress_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own progress" ON public.progress_logs FOR DELETE USING (auth.uid() = user_id);

INSERT INTO public.trainers (name, specialty, bio, experience_years, rating, image_url, certifications) VALUES
('Mike Ross', 'Strength & Conditioning', 'Former powerlifting champion with 12 years of coaching experience. Specializes in building raw strength and functional fitness.', 12, 4.9, 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400', ARRAY['NSCA-CSCS', 'USAW Level 2']),
('Sarah Chen', 'HIIT & Cardio', 'High-energy trainer who makes every session count. Expert in metabolic conditioning and fat loss programs.', 8, 4.8, 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400', ARRAY['ACE-CPT', 'CrossFit Level 2']),
('Lisa Park', 'Yoga & Mobility', 'Certified yoga instructor and mobility specialist. Helps athletes recover faster and move better.', 10, 4.7, 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400', ARRAY['RYT-500', 'FMS Level 2']),
('Jake Torres', 'CrossFit & Functional', 'CrossFit Games competitor turned coach. Builds well-rounded athletes through varied programming.', 7, 4.8, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', ARRAY['CrossFit Level 3', 'NASM-PES']),
('Dave King', 'Boxing & MMA', 'Professional boxing coach with MMA background. Teaches technique, conditioning, and mental toughness.', 15, 4.9, 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400', ARRAY['USA Boxing Coach', 'NASM-CPT']),
('Emma Wilson', 'Nutrition & Wellness', 'Registered dietitian and certified personal trainer. Combines nutrition science with practical fitness coaching.', 9, 4.6, 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400', ARRAY['RD', 'ACSM-EP']);