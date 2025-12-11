/*
  # Fix Function Security Issues
  
  ## Overview
  Addresses security warnings related to mutable search paths in database functions.
  
  ## Security Improvements
  
  ### 1. Function Search Path Protection
  - Sets explicit, immutable search paths on `handle_new_user` function
  - Sets explicit, immutable search paths on `update_updated_at_column` function
  - Prevents search path manipulation attacks
  
  ## Important Notes
  1. Functions now explicitly reference schemas to prevent search_path manipulation
  2. SECURITY DEFINER functions are particularly vulnerable to search_path attacks
  3. Setting search_path prevents malicious users from hijacking function behavior
*/

-- Recreate handle_new_user function with explicit search_path
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = ''
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', '')
  );
  RETURN NEW;
END;
$$;

-- Recreate update_updated_at_column function with explicit search_path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
SET search_path = ''
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
