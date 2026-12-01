-- Run before deploying the changed files. Existing tours are not renamed by this migration.
BEGIN;
CREATE TABLE IF NOT EXISTS public.tour_slug_redirects (
 old_slug text PRIMARY KEY,
 tour_id uuid NOT NULL REFERENCES public.custom_tours(id) ON DELETE CASCADE
);
ALTER TABLE public.tour_slug_redirects ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Read published tour redirects" ON public.tour_slug_redirects;
CREATE POLICY "Read published tour redirects" ON public.tour_slug_redirects FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.custom_tours t WHERE t.id=tour_id AND t.published AND NOT t.archived));
CREATE OR REPLACE FUNCTION public.handle_tour_slug_change() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
 IF TG_OP = 'UPDATE' THEN
  IF NEW.slug = OLD.slug THEN RETURN NEW; END IF;
  IF OLD.is_original THEN RAISE EXCEPTION 'Original tour URLs are protected'; END IF;
 END IF;
 IF NEW.slug IN ('adjara','martvili','gomis','svaneti','kobuleti','dashbashi','vardzia','tusheti','beshumi','kazbegi','highlights','airport-transfers') AND NOT NEW.is_original THEN RAISE EXCEPTION 'Reserved tour URL'; END IF;
 IF EXISTS (SELECT 1 FROM public.tour_slug_redirects WHERE old_slug=NEW.slug AND tour_id<>NEW.id) THEN RAISE EXCEPTION 'URL reserved by another tour redirect'; END IF;
 IF TG_OP = 'UPDATE' THEN
  DELETE FROM public.tour_slug_redirects WHERE old_slug=NEW.slug AND tour_id=NEW.id;
  INSERT INTO public.tour_slug_redirects(old_slug,tour_id) VALUES (OLD.slug,OLD.id);
  IF EXISTS (SELECT 1 FROM public.tour_prices WHERE slug=NEW.slug) THEN RAISE EXCEPTION 'Price record already exists for destination slug'; END IF;
  UPDATE public.tour_prices SET slug=NEW.slug WHERE slug=OLD.slug;
  UPDATE public.tour_page_media SET slug=NEW.slug WHERE slug=OLD.slug;
  UPDATE public.tour_content SET slug=NEW.slug WHERE slug=OLD.slug;
  UPDATE public.seo_landing_pages SET tour_slugs=array_replace(tour_slugs,OLD.slug,NEW.slug) WHERE OLD.slug=ANY(tour_slugs);
 END IF;
 RETURN NEW;
END; $$;
DROP TRIGGER IF EXISTS handle_tour_slug_change ON public.custom_tours;
CREATE TRIGGER handle_tour_slug_change BEFORE INSERT OR UPDATE OF slug ON public.custom_tours FOR EACH ROW EXECUTE FUNCTION public.handle_tour_slug_change();
COMMIT;
