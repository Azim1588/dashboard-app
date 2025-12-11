import { supabase } from '../lib/supabase';
import type { User, UserUpdate } from '../types';

export const usersService = {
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

  updateCurrentUser: async (userData: UserUpdate): Promise<User> => {
    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();

    if (authError) throw authError;
    if (!authUser) throw new Error('Not authenticated');

    if (userData.password) {
      const { error: passwordError } = await supabase.auth.updateUser({
        password: userData.password,
      });
      if (passwordError) throw passwordError;
    }

    if (userData.email || userData.first_name || userData.last_name) {
      const updateData: Partial<{ email: string; first_name: string; last_name: string }> = {};
      if (userData.email) updateData.email = userData.email;
      if (userData.first_name) updateData.first_name = userData.first_name;
      if (userData.last_name) updateData.last_name = userData.last_name;

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .update(updateData)
        .eq('id', authUser.id)
        .select()
        .single();

      if (profileError) throw profileError;

      if (userData.email) {
        const { error: emailError } = await supabase.auth.updateUser({
          email: userData.email,
        });
        if (emailError) throw emailError;
      }

      return {
        id: profile.id,
        email: profile.email,
        first_name: profile.first_name,
        last_name: profile.last_name,
      };
    }

    return usersService.getCurrentUser();
  },
};
