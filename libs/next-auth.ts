import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export const authOptions: NextAuthOptions = {
  // Set any random key in .env.local
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!,
      async profile(profile) {
        return {
          id: profile.sub,
          name: profile.given_name ? profile.given_name : profile.name,
          email: profile.email,
          image: profile.picture,
        };
      },
    }),
    EmailProvider({
      server: {
        host: "smtp.resend.com",
        port: 465,
        auth: {
          user: "resend",
          pass: process.env.RESEND_API_KEY,
        },
      },
      from: "noreply@manus-cloud.space",
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" || account?.provider === "email") {
        try {
          // 检查用户是否已存在
          const { data: existingUser } = await supabase
            .from('users')
            .select('*')
            .eq('email', user.email)
            .single()

          if (!existingUser) {
            // 创建新用户
            const { error } = await supabase
              .from('users')
              .insert({
                email: user.email,
                username: user.name,
                avatar_url: user.image,
                subscription_type: 'free'
              })

            if (error) {
              console.error('创建用户失败:', error)
              return false
            }
          }
          return true
        } catch (error) {
          console.error('登录回调错误:', error)
          return false
        }
      }
      return true
    },

    async session({ session, token }) {
      if (session?.user?.email) {
        try {
          // 从Supabase获取用户信息
          const { data: userData } = await supabase
            .from('users')
            .select('*')
            .eq('email', session.user.email)
            .single()

          if (userData) {
            session.user.id = userData.id
            session.user.subscription_type = userData.subscription_type
            session.user.username = userData.username
          }
        } catch (error) {
          console.error('获取用户信息失败:', error)
        }
      }
      return session
    },

    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },

  theme: {
    brandColor: "#8B5CF6", // purple-500
    logo: "https://manus-cloud.space/logo.png",
  },
};

export default NextAuth(authOptions);

