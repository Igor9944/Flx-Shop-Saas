/**
 * FLEX SHOP — Database types
 * Generated from supabase/migrations (see FLEX_SHOP_DATABASE.sql).
 * Keep this file in sync with the SQL schema.
 */

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type AppRole = "customer" | "support" | "admin";
export type ProductType =
  | "DIRECT_TOPUP"
  | "EMAIL_CODE"
  | "SUBSCRIPTION"
  | "PASS_OR_BUNDLE"
  | "GAME_KEY"
  | "MANUAL_EXCEPTION";
export type OrderStatus =
  | "DRAFT"
  | "PENDING_PAYMENT"
  | "PAYMENT_FAILED"
  | "PAID"
  | "FULFILLMENT_QUEUED"
  | "PROCESSING"
  | "DELIVERED"
  | "FULFILLMENT_FAILED"
  | "REVIEW_REQUIRED"
  | "REFUND_PENDING"
  | "REFUNDED"
  | "CANCELLED";
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "EXPIRED" | "REFUND_PENDING" | "REFUNDED";
export type FulfillmentStatus =
  | "QUEUED"
  | "PROCESSING"
  | "DELIVERED"
  | "FAILED"
  | "REVIEW_REQUIRED"
  | "CANCELLED";
export type ProviderStatus = "ACTIVE" | "DISABLED" | "SUSPENDED";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          display_name: string | null;
          country_code: string | null;
          language: string | null;
          status: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string | null;
          country_code?: string | null;
          language?: string | null;
          status?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          display_name?: string | null;
          country_code?: string | null;
          language?: string | null;
          status?: string | null;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "profiles_id_fkey"; columns: ["id"]; isOneOne: true; referencedEntity: "auth.users"; referencedColumns: ["id"] }
        ];
      };
      user_roles: {
        Row: {
          user_id: string;
          role: AppRole;
          granted_at: string;
        };
        Insert: {
          user_id: string;
          role: AppRole;
          granted_at?: string;
        };
        Update: {
          user_id?: string;
          role?: AppRole;
          granted_at?: string;
        };
        Relationships: [
          { foreignKeyName: "user_roles_user_id_fkey"; columns: ["user_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      countries: {
        Row: {
          code: string;
          name: string;
          currency_code: string;
          timezone: string;
          default_language: string;
          active: boolean;
        };
        Insert: {
          code: string;
          name: string;
          currency_code: string;
          timezone: string;
          default_language: string;
          active?: boolean;
        };
        Update: {
          code?: string;
          name?: string;
          currency_code?: string;
          timezone?: string;
          default_language?: string;
          active?: boolean;
        };
        Relationships: [];
      };
      currencies: {
        Row: {
          code: string;
          name: string;
          precision: number;
        };
        Insert: {
          code: string;
          name: string;
          precision?: number;
        };
        Update: {
          code?: string;
          name?: string;
          precision?: number;
        };
        Relationships: [];
      };
      games: {
        Row: {
          id: string;
          name: string;
          slug: string;
          publisher: string | null;
          logo_url: string | null;
          status: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          publisher?: string | null;
          logo_url?: string | null;
          status?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          publisher?: string | null;
          logo_url?: string | null;
          status?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          game_id: string | null;
          parent_id: string | null;
          name: string;
          slug: string;
          sort_order: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          game_id?: string | null;
          parent_id?: string | null;
          name: string;
          slug: string;
          sort_order?: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          game_id?: string | null;
          parent_id?: string | null;
          name?: string;
          slug?: string;
          sort_order?: number;
          active?: boolean;
        };
        Relationships: [
          { foreignKeyName: "categories_game_id_fkey"; columns: ["game_id"]; isOneOne: false; referencedEntity: "games"; referencedColumns: ["id"] },
          { foreignKeyName: "categories_parent_id_fkey"; columns: ["parent_id"]; isOneOne: false; referencedEntity: "categories"; referencedColumns: ["id"] }
        ];
      };
      products: {
        Row: {
          id: string;
          game_id: string;
          category_id: string | null;
          type: ProductType;
          name: string;
          slug: string;
          short_description: string | null;
          full_description: string | null;
          platform: string | null;
          region: string | null;
          currency_code: string;
          dynamic_fields: Json;
          delivery_mode: string;
          activation_instructions: string | null;
          status: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          game_id: string;
          category_id?: string | null;
          type: ProductType;
          name: string;
          slug: string;
          short_description?: string | null;
          full_description?: string | null;
          platform?: string | null;
          region?: string | null;
          currency_code: string;
          dynamic_fields?: Json;
          delivery_mode: string;
          activation_instructions?: string | null;
          status?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          game_id?: string;
          category_id?: string | null;
          type?: ProductType;
          name?: string;
          slug?: string;
          short_description?: string | null;
          full_description?: string | null;
          platform?: string | null;
          region?: string | null;
          currency_code?: string;
          dynamic_fields?: Json;
          delivery_mode?: string;
          activation_instructions?: string | null;
          status?: string | null;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "products_game_id_fkey"; columns: ["game_id"]; isOneOne: false; referencedEntity: "games"; referencedColumns: ["id"] },
          { foreignKeyName: "products_category_id_fkey"; columns: ["category_id"]; isOneOne: false; referencedEntity: "categories"; referencedColumns: ["id"] },
          { foreignKeyName: "products_currency_code_fkey"; columns: ["currency_code"]; isOneOne: false; referencedEntity: "currencies"; referencedColumns: ["code"] }
        ];
      };
      product_countries: {
        Row: {
          product_id: string;
          country_code: string;
          active: boolean;
        };
        Insert: {
          product_id: string;
          country_code: string;
          active?: boolean;
        };
        Update: {
          product_id?: string;
          country_code?: string;
          active?: boolean;
        };
        Relationships: [
          { foreignKeyName: "product_countries_product_id_fkey"; columns: ["product_id"]; isOneOne: true; referencedEntity: "products"; referencedColumns: ["id"] },
          { foreignKeyName: "product_countries_country_code_fkey"; columns: ["country_code"]; isOneOne: true; referencedEntity: "countries"; referencedColumns: ["code"] }
        ];
      };
      price_versions: {
        Row: {
          id: string;
          product_id: string;
          public_amount: number;
          provider_cost: number;
          payment_fee: number;
          currency_code: string;
          valid_from: string;
          valid_to: string | null;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          product_id: string;
          public_amount: number;
          provider_cost: number;
          payment_fee?: number;
          currency_code: string;
          valid_from?: string;
          valid_to?: string | null;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          product_id?: string;
          public_amount?: number;
          provider_cost?: number;
          payment_fee?: number;
          currency_code?: string;
          valid_from?: string;
          valid_to?: string | null;
          created_by?: string | null;
        };
        Relationships: [
          { foreignKeyName: "price_versions_product_id_fkey"; columns: ["product_id"]; isOneOne: false; referencedEntity: "products"; referencedColumns: ["id"] },
          { foreignKeyName: "price_versions_currency_code_fkey"; columns: ["currency_code"]; isOneOne: false; referencedEntity: "currencies"; referencedColumns: ["code"] },
          { foreignKeyName: "price_versions_created_by_fkey"; columns: ["created_by"]; isOneOne: false; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      providers: {
        Row: {
          id: string;
          name: string;
          status: ProviderStatus;
          environment: string;
          base_url: string | null;
          credential_ref: string | null;
          webhook_secret_ref: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          status?: ProviderStatus;
          environment?: string;
          base_url?: string | null;
          credential_ref?: string | null;
          webhook_secret_ref?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          status?: ProviderStatus;
          environment?: string;
          base_url?: string | null;
          credential_ref?: string | null;
          webhook_secret_ref?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      provider_mappings: {
        Row: {
          id: string;
          provider_id: string;
          product_id: string;
          external_product_id: string;
          external_denomination: string | null;
          active: boolean;
        };
        Insert: {
          id?: string;
          provider_id: string;
          product_id: string;
          external_product_id: string;
          external_denomination?: string | null;
          active?: boolean;
        };
        Update: {
          id?: string;
          provider_id?: string;
          product_id?: string;
          external_product_id?: string;
          external_denomination?: string | null;
          active?: boolean;
        };
        Relationships: [
          { foreignKeyName: "provider_mappings_provider_id_fkey"; columns: ["provider_id"]; isOneOne: false; referencedEntity: "providers"; referencedColumns: ["id"] },
          { foreignKeyName: "provider_mappings_product_id_fkey"; columns: ["product_id"]; isOneOne: false; referencedEntity: "products"; referencedColumns: ["id"] }
        ];
      };
      provider_quotes: {
        Row: {
          id: string;
          provider_id: string;
          mapping_id: string;
          amount: number;
          currency_code: string;
          expires_at: string;
          obtained_at: string;
        };
        Insert: {
          id?: string;
          provider_id: string;
          mapping_id: string;
          amount: number;
          currency_code: string;
          expires_at: string;
          obtained_at?: string;
        };
        Update: {
          id?: string;
          provider_id?: string;
          mapping_id?: string;
          amount?: number;
          currency_code?: string;
          expires_at?: string;
          obtained_at?: string;
        };
        Relationships: [
          { foreignKeyName: "provider_quotes_provider_id_fkey"; columns: ["provider_id"]; isOneOne: false; referencedEntity: "providers"; referencedColumns: ["id"] },
          { foreignKeyName: "provider_quotes_mapping_id_fkey"; columns: ["mapping_id"]; isOneOne: false; referencedEntity: "provider_mappings"; referencedColumns: ["id"] },
          { foreignKeyName: "provider_quotes_currency_code_fkey"; columns: ["currency_code"]; isOneOne: false; referencedEntity: "currencies"; referencedColumns: ["code"] }
        ];
      };
      player_lookups: {
        Row: {
          id: string;
          customer_id: string;
          provider_id: string | null;
          game_id: string;
          uid: string;
          server: string | null;
          returned_nickname: string | null;
          result: string;
          confirmed: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          provider_id?: string | null;
          game_id: string;
          uid: string;
          server?: string | null;
          returned_nickname?: string | null;
          result?: string;
          confirmed?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          provider_id?: string | null;
          game_id?: string;
          uid?: string;
          server?: string | null;
          returned_nickname?: string | null;
          result?: string;
          confirmed?: boolean;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "player_lookups_customer_id_fkey"; columns: ["customer_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] },
          { foreignKeyName: "player_lookups_provider_id_fkey"; columns: ["provider_id"]; isOneOne: false; referencedEntity: "providers"; referencedColumns: ["id"] },
          { foreignKeyName: "player_lookups_game_id_fkey"; columns: ["game_id"]; isOneOne: false; referencedEntity: "games"; referencedColumns: ["id"] }
        ];
      };
      orders: {
        Row: {
          id: string;
          reference: string;
          customer_id: string;
          country_code: string;
          status: OrderStatus;
          snapshot: Json;
          idempotency_key: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          reference: string;
          customer_id: string;
          country_code: string;
          status?: OrderStatus;
          snapshot: Json;
          idempotency_key: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          reference?: string;
          customer_id?: string;
          country_code?: string;
          status?: OrderStatus;
          snapshot?: Json;
          idempotency_key?: string;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "orders_customer_id_fkey"; columns: ["customer_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] },
          { foreignKeyName: "orders_country_code_fkey"; columns: ["country_code"]; isOneOne: true; referencedEntity: "countries"; referencedColumns: ["code"] }
        ];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          quantity: number;
          price_version_id: string;
          unit_amount: number;
          currency_code: string;
          product_snapshot: Json;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          quantity?: number;
          price_version_id: string;
          unit_amount: number;
          currency_code: string;
          product_snapshot: Json;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          quantity?: number;
          price_version_id?: string;
          unit_amount?: number;
          currency_code?: string;
          product_snapshot?: Json;
        };
        Relationships: [
          { foreignKeyName: "order_items_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] },
          { foreignKeyName: "order_items_product_id_fkey"; columns: ["product_id"]; isOneOne: false; referencedEntity: "products"; referencedColumns: ["id"] },
          { foreignKeyName: "order_items_price_version_id_fkey"; columns: ["price_version_id"]; isOneOne: true; referencedEntity: "price_versions"; referencedColumns: ["id"] },
          { foreignKeyName: "order_items_currency_code_fkey"; columns: ["currency_code"]; isOneOne: false; referencedEntity: "currencies"; referencedColumns: ["code"] }
        ];
      };
      order_inputs: {
        Row: {
          id: string;
          order_id: string;
          field_name: string;
          field_value_encrypted: string;
          confirmed: boolean;
        };
        Insert: {
          id?: string;
          order_id: string;
          field_name: string;
          field_value_encrypted: string;
          confirmed?: boolean;
        };
        Update: {
          id?: string;
          order_id?: string;
          field_name?: string;
          field_value_encrypted?: string;
          confirmed?: boolean;
        };
        Relationships: [
          { foreignKeyName: "order_inputs_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] }
        ];
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          provider: string;
          method: string | null;
          amount: number;
          currency_code: string;
          status: PaymentStatus;
          provider_reference: string | null;
          idempotency_key: string;
          initiated_at: string;
          succeeded_at: string | null;
        };
        Insert: {
          id?: string;
          order_id: string;
          provider: string;
          method?: string | null;
          amount: number;
          currency_code: string;
          status?: PaymentStatus;
          provider_reference?: string | null;
          idempotency_key: string;
          initiated_at?: string;
          succeeded_at?: string | null;
        };
        Update: {
          id?: string;
          order_id?: string;
          provider?: string;
          method?: string | null;
          amount?: number;
          currency_code?: string;
          status?: PaymentStatus;
          provider_reference?: string | null;
          idempotency_key?: string;
          succeeded_at?: string | null;
        };
        Relationships: [
          { foreignKeyName: "payments_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] }
        ];
      };
      payment_events: {
        Row: {
          id: string;
          payment_id: string | null;
          event_id: string | null;
          provider_reference: string | null;
          raw_payload_redacted: Json;
          signature_valid: boolean;
          result: string;
          received_at: string;
        };
        Insert: {
          id?: string;
          payment_id?: string | null;
          event_id?: string | null;
          provider_reference?: string | null;
          raw_payload_redacted?: Json;
          signature_valid?: boolean;
          result: string;
          received_at?: string;
        };
        Update: {
          id?: string;
          payment_id?: string | null;
          event_id?: string | null;
          provider_reference?: string | null;
          raw_payload_redacted?: Json;
          signature_valid?: boolean;
          result?: string;
          received_at?: string;
        };
        Relationships: [
          { foreignKeyName: "payment_events_payment_id_fkey"; columns: ["payment_id"]; isOneOne: true; referencedEntity: "payments"; referencedColumns: ["id"] }
        ];
      };
      fulfillment_jobs: {
        Row: {
          id: string;
          order_id: string;
          provider_id: string | null;
          status: FulfillmentStatus;
          idempotency_key: string;
          attempt_count: number;
          next_attempt_at: string | null;
          locked_at: string | null;
          dead_lettered: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          provider_id?: string | null;
          status?: FulfillmentStatus;
          idempotency_key: string;
          attempt_count?: number;
          next_attempt_at?: string | null;
          locked_at?: string | null;
          dead_lettered?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          provider_id?: string | null;
          status?: FulfillmentStatus;
          idempotency_key?: string;
          attempt_count?: number;
          next_attempt_at?: string | null;
          locked_at?: string | null;
          dead_lettered?: boolean;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "fulfillment_jobs_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] },
          { foreignKeyName: "fulfillment_jobs_provider_id_fkey"; columns: ["provider_id"]; isOneOne: false; referencedEntity: "providers"; referencedColumns: ["id"] }
        ];
      };
      provider_attempts: {
        Row: {
          id: string;
          job_id: string;
          provider_reference: string | null;
          request_redacted: Json;
          response_redacted: Json;
          status: string;
          error_code: string | null;
          latency_ms: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_id: string;
          provider_reference?: string | null;
          request_redacted?: Json;
          response_redacted?: Json;
          status: string;
          error_code?: string | null;
          latency_ms?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          job_id?: string;
          provider_reference?: string | null;
          request_redacted?: Json;
          response_redacted?: Json;
          status?: string;
          error_code?: string | null;
          latency_ms?: number | null;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "provider_attempts_job_id_fkey"; columns: ["job_id"]; isOneOne: true; referencedEntity: "fulfillment_jobs"; referencedColumns: ["id"] }
        ];
      };
      gift_codes: {
        Row: {
          id: string;
          order_id: string;
          provider_id: string;
          encrypted_code: string;
          region: string | null;
          status: string | null;
          email_sent_at: string | null;
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          provider_id: string;
          encrypted_code: string;
          region?: string | null;
          status?: string | null;
          email_sent_at?: string | null;
          expires_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          provider_id?: string;
          encrypted_code?: string;
          region?: string | null;
          status?: string | null;
          email_sent_at?: string | null;
          expires_at?: string | null;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "gift_codes_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] },
          { foreignKeyName: "gift_codes_provider_id_fkey"; columns: ["provider_id"]; isOneOne: true; referencedEntity: "providers"; referencedColumns: ["id"] }
        ];
      };
      notifications: {
        Row: {
          id: string;
          customer_id: string | null;
          type: string;
          channel: string;
          language: string;
          status: string | null;
          content_version: string | null;
          attempts: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          type: string;
          channel: string;
          language: string;
          status?: string | null;
          content_version?: string | null;
          attempts?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          type?: string;
          channel?: string;
          language?: string;
          status?: string | null;
          content_version?: string | null;
          attempts?: number;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "notifications_customer_id_fkey"; columns: ["customer_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      support_tickets: {
        Row: {
          id: string;
          number: string;
          customer_id: string;
          order_id: string | null;
          category: string;
          priority: string | null;
          status: string | null;
          assignee_id: string | null;
          language: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          number: string;
          customer_id: string;
          order_id?: string | null;
          category: string;
          priority?: string | null;
          status?: string | null;
          assignee_id?: string | null;
          language?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          number?: string;
          customer_id?: string;
          order_id?: string | null;
          category?: string;
          priority?: string | null;
          status?: string | null;
          assignee_id?: string | null;
          language?: string | null;
          updated_at?: string;
        };
        Relationships: [
          { foreignKeyName: "support_tickets_customer_id_fkey"; columns: ["customer_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] },
          { foreignKeyName: "support_tickets_order_id_fkey"; columns: ["order_id"]; isOneOne: true; referencedEntity: "orders"; referencedColumns: ["id"] },
          { foreignKeyName: "support_tickets_assignee_id_fkey"; columns: ["assignee_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      ticket_messages: {
        Row: {
          id: string;
          ticket_id: string;
          author_id: string;
          body: string;
          internal_note: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          ticket_id: string;
          author_id: string;
          body: string;
          internal_note?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          ticket_id?: string;
          author_id?: string;
          body?: string;
          internal_note?: boolean;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "ticket_messages_ticket_id_fkey"; columns: ["ticket_id"]; isOneOne: true; referencedEntity: "support_tickets"; referencedColumns: ["id"] },
          { foreignKeyName: "ticket_messages_author_id_fkey"; columns: ["author_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      faq_articles: {
        Row: {
          id: string;
          slug: string;
          question_fr: string;
          answer_fr: string;
          question_en: string;
          answer_en: string;
          approved: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          question_fr: string;
          answer_fr: string;
          question_en: string;
          answer_en: string;
          approved?: boolean;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          question_fr?: string;
          answer_fr?: string;
          question_en?: string;
          answer_en?: string;
          approved?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          id: number;
          actor_id: string | null;
          action: string;
          target_type: string;
          target_id: string | null;
          before_value: Json | null;
          after_value: Json | null;
          correlation_id: string | null;
          ip: string | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          actor_id?: string | null;
          action: string;
          target_type: string;
          target_id?: string | null;
          before_value?: Json | null;
          after_value?: Json | null;
          correlation_id?: string | null;
          ip?: string | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          actor_id?: string | null;
          action?: string;
          target_type?: string;
          target_id?: string | null;
          before_value?: Json | null;
          after_value?: Json | null;
          correlation_id?: string | null;
          ip?: string | null;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "audit_logs_actor_id_fkey"; columns: ["actor_id"]; isOneOne: true; referencedEntity: "profiles"; referencedColumns: ["id"] }
        ];
      };
      webhook_events: {
        Row: {
          id: string;
          source: string;
          event_id: string;
          signature_valid: boolean;
          payload_redacted: Json | null;
          processed: boolean;
          result: string | null;
          received_at: string;
        };
        Insert: {
          id?: string;
          source: string;
          event_id: string;
          signature_valid: boolean;
          payload_redacted?: Json | null;
          processed?: boolean;
          result?: string | null;
          received_at?: string;
        };
        Update: {
          id?: string;
          source?: string;
          event_id?: string;
          signature_valid?: boolean;
          payload_redacted?: Json | null;
          processed?: boolean;
          result?: string | null;
          received_at?: string;
        };
        Relationships: [];
      };
      idempotency_keys: {
        Row: {
          key: string;
          scope: string;
          resource_id: string | null;
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          key: string;
          scope: string;
          resource_id?: string | null;
          expires_at?: string | null;
          created_at?: string;
        };
        Update: {
          key?: string;
          scope?: string;
          resource_id?: string | null;
          expires_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: {};
        Returns: boolean;
      };
      is_support: {
        Args: {};
        Returns: boolean;
      };
    };
    Enums: {
      app_role: AppRole;
      product_type: ProductType;
      order_status: OrderStatus;
      payment_status: PaymentStatus;
      fulfillment_status: FulfillmentStatus;
      provider_status: ProviderStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
