import { supabase } from '../lib/supabase';
import type { LoginRequest, RegisterRequest, User } from '../types';

export const authService = {
  login: async (data: LoginRequest): Promise<{ access_token: string; user: User }> => {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.username,
      password: data.password,
    });

    if (error) throw error;
    if (!authData.user || !authData.session) throw new Error('Login failed');

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .maybeSingle();

    if (profileError) throw profileError;
    if (!profile) throw new Error('Profile not found');

    return {
      access_token: authData.session.access_token,
      user: {
        id: profile.id,
        email: profile.email,
        first_name: profile.first_name,
        last_name: profile.last_name,
      },
    };
  },

  register: async (data: RegisterRequest): Promise<User> => {
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          first_name: data.first_name,
          last_name: data.last_name,
        },
      },
    });

    if (error) throw error;
    if (!authData.user) throw new Error('Registration failed');

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .maybeSingle();

    if (profileError) throw profileError;
    if (!profile) throw new Error('Profile not found');

    return {
      id: profile.id,
      email: profile.email,
      first_name: profile.first_name,
      last_name: profile.last_name,
    };
  },

  getCurrentUser: async (): Promise<User> => {
    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();

    if (authError) throw authError;
    if (!authUser) throw new Error('Not authenticated');

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    if (profileError) throw profileError;
    if (!profile) throw new Error('Profile not found');

    return {
      id: profile.id,
      email: profile.email,
      first_name: profile.first_name,
      last_name: profile.last_name,
    };
  },

  logout: async (): Promise<void> => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
};
