export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      cash_movements: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          created_by_name: string | null
          id: string
          notes: string | null
          reason: string
          restaurant_id: string
          session_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by: string
          created_by_name?: string | null
          id?: string
          notes?: string | null
          reason: string
          restaurant_id: string
          session_id: string
          type: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          id?: string
          notes?: string | null
          reason?: string
          restaurant_id?: string
          session_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_movements_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "cash_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_registers: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_registers_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_sessions: {
        Row: {
          card_sales: number
          cash_in_total: number
          cash_out_total: number
          cash_sales: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          counted_amount: number | null
          created_at: string
          denominations: Json | null
          difference: number | null
          expected_amount: number | null
          id: string
          notes: string | null
          opened_at: string
          opened_by: string
          opened_by_name: string | null
          opening_amount: number
          other_sales: number
          register_id: string
          restaurant_id: string
          signature: string | null
          signed_by_name: string | null
          status: string
          tips_card: number
          tips_cash: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_sales?: number
          cash_in_total?: number
          cash_out_total?: number
          cash_sales?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          counted_amount?: number | null
          created_at?: string
          denominations?: Json | null
          difference?: number | null
          expected_amount?: number | null
          id?: string
          notes?: string | null
          opened_at?: string
          opened_by: string
          opened_by_name?: string | null
          opening_amount?: number
          other_sales?: number
          register_id: string
          restaurant_id: string
          signature?: string | null
          signed_by_name?: string | null
          status?: string
          tips_card?: number
          tips_cash?: number
          updated_at?: string
        }
        Update: {
          card_sales?: number
          cash_in_total?: number
          cash_out_total?: number
          cash_sales?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          counted_amount?: number | null
          created_at?: string
          denominations?: Json | null
          difference?: number | null
          expected_amount?: number | null
          id?: string
          notes?: string | null
          opened_at?: string
          opened_by?: string
          opened_by_name?: string | null
          opening_amount?: number
          other_sales?: number
          register_id?: string
          restaurant_id?: string
          signature?: string | null
          signed_by_name?: string | null
          status?: string
          tips_card?: number
          tips_cash?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_sessions_register_id_fkey"
            columns: ["register_id"]
            isOneToOne: false
            referencedRelation: "cash_registers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_sessions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      category_settings: {
        Row: {
          active: boolean
          auto_marchar_enabled: boolean
          auto_marchar_station: string | null
          category_name: string
          created_at: string
          display_order: number
          id: string
          production_station_id: string | null
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          auto_marchar_enabled?: boolean
          auto_marchar_station?: string | null
          category_name: string
          created_at?: string
          display_order?: number
          id?: string
          production_station_id?: string | null
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          auto_marchar_enabled?: boolean
          auto_marchar_station?: string | null
          category_name?: string
          created_at?: string
          display_order?: number
          id?: string
          production_station_id?: string | null
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "category_settings_production_station_id_fkey"
            columns: ["production_station_id"]
            isOneToOne: false
            referencedRelation: "production_stations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_settings_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_closings: {
        Row: {
          closing_date: string
          created_at: string
          created_by: string
          created_by_name: string | null
          id: string
          restaurant_id: string
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          closing_date: string
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          id?: string
          restaurant_id: string
          summary: NonNullable<Json>
        }
        Update: {
          closing_date?: string
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          id?: string
          restaurant_id?: string
          summary?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "daily_closings_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      floor_plan_elements: {
        Row: {
          color: string | null
          created_at: string
          height: number
          id: string
          label: string | null
          restaurant_id: string
          rotation: number
          type: Database["public"]["Enums"]["floor_element_type"]
          updated_at: string
          width: number
          x: number
          y: number
          zone: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          height?: number
          id?: string
          label?: string | null
          restaurant_id: string
          rotation?: number
          type: Database["public"]["Enums"]["floor_element_type"]
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zone?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          height?: number
          id?: string
          label?: string | null
          restaurant_id?: string
          rotation?: number
          type?: Database["public"]["Enums"]["floor_element_type"]
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zone?: string
        }
        Relationships: []
      }
      invoice_customers: {
        Row: {
          address: string | null
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          legal_name: string
          phone: string | null
          postal_code: string | null
          restaurant_id: string
          tax_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name: string
          phone?: string | null
          postal_code?: string | null
          restaurant_id: string
          tax_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string
          phone?: string | null
          postal_code?: string | null
          restaurant_id?: string
          tax_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_customers_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          base_amount: number
          created_at: string
          id: string
          invoice_id: string
          position: number
          product_name: string
          quantity: number
          tax_amount: number
          total_amount: number
          unit_price: number
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          base_amount?: number
          created_at?: string
          id?: string
          invoice_id: string
          position?: number
          product_name: string
          quantity?: number
          tax_amount?: number
          total_amount?: number
          unit_price?: number
          vat_rate?: number
        }
        Update: {
          base_amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          position?: number
          product_name?: string
          quantity?: number
          tax_amount?: number
          total_amount?: number
          unit_price?: number
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_series: {
        Row: {
          created_at: string
          id: string
          last_number: number
          prefix: string
          restaurant_id: string
          type: Database["public"]["Enums"]["invoice_type"]
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_number?: number
          prefix: string
          restaurant_id: string
          type: Database["public"]["Enums"]["invoice_type"]
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          last_number?: number
          prefix?: string
          restaurant_id?: string
          type?: Database["public"]["Enums"]["invoice_type"]
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_series_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_tax_breakdown: {
        Row: {
          base_amount: number
          created_at: string
          id: string
          invoice_id: string
          tax_amount: number
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          base_amount?: number
          created_at?: string
          id?: string
          invoice_id: string
          tax_amount?: number
          vat_rate: number
        }
        Update: {
          base_amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          tax_amount?: number
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_tax_breakdown_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          cash_session_id: string | null
          created_at: string
          currency: string
          customer_address: string | null
          customer_city: string | null
          customer_country: string | null
          customer_email: string | null
          customer_id: string | null
          customer_legal_name: string | null
          customer_phone: string | null
          customer_postal_code: string | null
          customer_tax_id: string | null
          digital_signature: string | null
          id: string
          invoice_number: string
          issued_at: string
          issued_by_user_id: string | null
          issued_by_waiter_id: string | null
          notes: string | null
          number_seq: number
          payment_id: string | null
          payment_method: string | null
          rectification_notes: string | null
          rectification_reason:
            | Database["public"]["Enums"]["rectification_reason"]
            | null
          rectifies_invoice_id: string | null
          rest_address: string | null
          rest_city: string | null
          rest_commercial_name: string | null
          rest_country: string | null
          rest_legal_name: string | null
          rest_phone: string | null
          rest_postal_code: string | null
          rest_tax_id: string | null
          restaurant_id: string
          series_id: string | null
          session_id: string | null
          status: Database["public"]["Enums"]["invoice_status"]
          subtotal: number
          table_number: string | null
          tax_total: number
          ticketbai_id: string | null
          ticketbai_signature: string | null
          total: number
          type: Database["public"]["Enums"]["invoice_type"]
          updated_at: string
          verifactu_chain_prev: string | null
          verifactu_hash: string | null
          verifactu_qr_url: string | null
          waiter_name: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          cash_session_id?: string | null
          created_at?: string
          currency?: string
          customer_address?: string | null
          customer_city?: string | null
          customer_country?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_legal_name?: string | null
          customer_phone?: string | null
          customer_postal_code?: string | null
          customer_tax_id?: string | null
          digital_signature?: string | null
          id?: string
          invoice_number: string
          issued_at?: string
          issued_by_user_id?: string | null
          issued_by_waiter_id?: string | null
          notes?: string | null
          number_seq: number
          payment_id?: string | null
          payment_method?: string | null
          rectification_notes?: string | null
          rectification_reason?:
            | Database["public"]["Enums"]["rectification_reason"]
            | null
          rectifies_invoice_id?: string | null
          rest_address?: string | null
          rest_city?: string | null
          rest_commercial_name?: string | null
          rest_country?: string | null
          rest_legal_name?: string | null
          rest_phone?: string | null
          rest_postal_code?: string | null
          rest_tax_id?: string | null
          restaurant_id: string
          series_id?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal?: number
          table_number?: string | null
          tax_total?: number
          ticketbai_id?: string | null
          ticketbai_signature?: string | null
          total?: number
          type?: Database["public"]["Enums"]["invoice_type"]
          updated_at?: string
          verifactu_chain_prev?: string | null
          verifactu_hash?: string | null
          verifactu_qr_url?: string | null
          waiter_name?: string | null
          year: number
        }
        Update: {
          cash_session_id?: string | null
          created_at?: string
          currency?: string
          customer_address?: string | null
          customer_city?: string | null
          customer_country?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_legal_name?: string | null
          customer_phone?: string | null
          customer_postal_code?: string | null
          customer_tax_id?: string | null
          digital_signature?: string | null
          id?: string
          invoice_number?: string
          issued_at?: string
          issued_by_user_id?: string | null
          issued_by_waiter_id?: string | null
          notes?: string | null
          number_seq?: number
          payment_id?: string | null
          payment_method?: string | null
          rectification_notes?: string | null
          rectification_reason?:
            | Database["public"]["Enums"]["rectification_reason"]
            | null
          rectifies_invoice_id?: string | null
          rest_address?: string | null
          rest_city?: string | null
          rest_commercial_name?: string | null
          rest_country?: string | null
          rest_legal_name?: string | null
          rest_phone?: string | null
          rest_postal_code?: string | null
          rest_tax_id?: string | null
          restaurant_id?: string
          series_id?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal?: number
          table_number?: string | null
          tax_total?: number
          ticketbai_id?: string | null
          ticketbai_signature?: string | null
          total?: number
          type?: Database["public"]["Enums"]["invoice_type"]
          updated_at?: string
          verifactu_chain_prev?: string | null
          verifactu_hash?: string | null
          verifactu_qr_url?: string | null
          waiter_name?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoices_cash_session_id_fkey"
            columns: ["cash_session_id"]
            isOneToOne: false
            referencedRelation: "cash_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "invoice_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_issued_by_waiter_id_fkey"
            columns: ["issued_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_rectifies_invoice_id_fkey"
            columns: ["rectifies_invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "invoice_series"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "table_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      kitchen_tickets: {
        Row: {
          course: Database["public"]["Enums"]["order_course"] | null
          created_at: string
          created_by: string | null
          fired_by_waiter_id: string | null
          id: string
          restaurant_id: string
          session_id: string
          station: Database["public"]["Enums"]["order_station"]
          status: Database["public"]["Enums"]["order_item_status"]
        }
        ComputedFields: never
        Insert: {
          course?: Database["public"]["Enums"]["order_course"] | null
          created_at?: string
          created_by?: string | null
          fired_by_waiter_id?: string | null
          id?: string
          restaurant_id: string
          session_id: string
          station: Database["public"]["Enums"]["order_station"]
          status?: Database["public"]["Enums"]["order_item_status"]
        }
        Update: {
          course?: Database["public"]["Enums"]["order_course"] | null
          created_at?: string
          created_by?: string | null
          fired_by_waiter_id?: string | null
          id?: string
          restaurant_id?: string
          session_id?: string
          station?: Database["public"]["Enums"]["order_station"]
          status?: Database["public"]["Enums"]["order_item_status"]
        }
        Relationships: [
          {
            foreignKeyName: "kitchen_tickets_fired_by_waiter_id_fkey"
            columns: ["fired_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kitchen_tickets_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "table_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_items: {
        Row: {
          active: boolean
          available: boolean
          available_for_sale: boolean
          category: string
          category_id: string | null
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          image_url: string | null
          name: string
          price: number
          restaurant_id: string
          subcategory: string | null
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          available?: boolean
          available_for_sale?: boolean
          category: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          restaurant_id: string
          subcategory?: string | null
          vat_rate?: number
        }
        Update: {
          active?: boolean
          available?: boolean
          available_for_sale?: boolean
          category?: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          restaurant_id?: string
          subcategory?: string | null
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "menu_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "category_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_items_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      modifier_groups: {
        Row: {
          applicable_categories: string[]
          created_at: string
          display_order: number | null
          id: string
          name: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          applicable_categories?: string[]
          created_at?: string
          display_order?: number | null
          id?: string
          name: string
          restaurant_id: string
        }
        Update: {
          applicable_categories?: string[]
          created_at?: string
          display_order?: number | null
          id?: string
          name?: string
          restaurant_id?: string
        }
        Relationships: []
      }
      modifiers: {
        Row: {
          available: boolean
          created_at: string
          display_order: number | null
          id: string
          modifier_group_id: string
          name: string
          price_adjustment: number
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          created_at?: string
          display_order?: number | null
          id?: string
          modifier_group_id: string
          name: string
          price_adjustment?: number
        }
        Update: {
          available?: boolean
          created_at?: string
          display_order?: number | null
          id?: string
          modifier_group_id?: string
          name?: string
          price_adjustment?: number
        }
        Relationships: [
          {
            foreignKeyName: "modifiers_modifier_group_id_fkey"
            columns: ["modifier_group_id"]
            isOneToOne: false
            referencedRelation: "modifier_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      order_item_audit_logs: {
        Row: {
          action_type: string
          created_at: string
          id: string
          menu_item_id: string | null
          order_id: string | null
          order_item_id: string | null
          performed_by_role: string | null
          performed_by_user_id: string | null
          performed_by_waiter_id: string | null
          product_name_snapshot: string | null
          quantity_snapshot: number | null
          reason: string | null
          restaurant_id: string
          table_session_id: string | null
          unit_price_snapshot: number | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          id?: string
          menu_item_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          performed_by_role?: string | null
          performed_by_user_id?: string | null
          performed_by_waiter_id?: string | null
          product_name_snapshot?: string | null
          quantity_snapshot?: number | null
          reason?: string | null
          restaurant_id: string
          table_session_id?: string | null
          unit_price_snapshot?: number | null
        }
        Update: {
          action_type?: string
          created_at?: string
          id?: string
          menu_item_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          performed_by_role?: string | null
          performed_by_user_id?: string | null
          performed_by_waiter_id?: string | null
          product_name_snapshot?: string | null
          quantity_snapshot?: number | null
          reason?: string | null
          restaurant_id?: string
          table_session_id?: string | null
          unit_price_snapshot?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_item_audit_logs_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_item_modifiers: {
        Row: {
          created_at: string
          id: string
          modifier_group: string
          modifier_id: string
          name: string
          order_item_id: string
          price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          modifier_group: string
          modifier_id: string
          name: string
          order_item_id: string
          price?: number
        }
        Update: {
          created_at?: string
          id?: string
          modifier_group?: string
          modifier_id?: string
          name?: string
          order_item_id?: string
          price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_item_modifiers_modifier_id_fkey"
            columns: ["modifier_id"]
            isOneToOne: false
            referencedRelation: "modifiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_item_modifiers_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          added_by_waiter_id: string | null
          base_unit_price: number
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by_user_id: string | null
          cancelled_by_waiter_id: string | null
          complimentary_at: string | null
          complimentary_by_user_id: string | null
          complimentary_by_waiter_id: string | null
          complimentary_original_unit_price: number | null
          complimentary_reason: string | null
          course: Database["public"]["Enums"]["order_course"]
          created_at: string
          deleted_at: string | null
          deleted_by_user_id: string | null
          deleted_by_waiter_id: string | null
          deletion_reason: string | null
          id: string
          is_complimentary: boolean
          menu_item_id: string
          modifiers: string[] | null
          notes: string | null
          order_id: string
          product_name_snapshot: string | null
          quantity: number
          sent_at: string | null
          station: Database["public"]["Enums"]["order_station"]
          status: Database["public"]["Enums"]["order_item_status"]
          unit_price: number
          vat_rate_snapshot: number | null
        }
        ComputedFields: never
        Insert: {
          added_by_waiter_id?: string | null
          base_unit_price?: number
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by_user_id?: string | null
          cancelled_by_waiter_id?: string | null
          complimentary_at?: string | null
          complimentary_by_user_id?: string | null
          complimentary_by_waiter_id?: string | null
          complimentary_original_unit_price?: number | null
          complimentary_reason?: string | null
          course?: Database["public"]["Enums"]["order_course"]
          created_at?: string
          deleted_at?: string | null
          deleted_by_user_id?: string | null
          deleted_by_waiter_id?: string | null
          deletion_reason?: string | null
          id?: string
          is_complimentary?: boolean
          menu_item_id: string
          modifiers?: string[] | null
          notes?: string | null
          order_id: string
          product_name_snapshot?: string | null
          quantity?: number
          sent_at?: string | null
          station?: Database["public"]["Enums"]["order_station"]
          status?: Database["public"]["Enums"]["order_item_status"]
          unit_price: number
          vat_rate_snapshot?: number | null
        }
        Update: {
          added_by_waiter_id?: string | null
          base_unit_price?: number
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by_user_id?: string | null
          cancelled_by_waiter_id?: string | null
          complimentary_at?: string | null
          complimentary_by_user_id?: string | null
          complimentary_by_waiter_id?: string | null
          complimentary_original_unit_price?: number | null
          complimentary_reason?: string | null
          course?: Database["public"]["Enums"]["order_course"]
          created_at?: string
          deleted_at?: string | null
          deleted_by_user_id?: string | null
          deleted_by_waiter_id?: string | null
          deletion_reason?: string | null
          id?: string
          is_complimentary?: boolean
          menu_item_id?: string
          modifiers?: string[] | null
          notes?: string | null
          order_id?: string
          product_name_snapshot?: string | null
          quantity?: number
          sent_at?: string | null
          station?: Database["public"]["Enums"]["order_station"]
          status?: Database["public"]["Enums"]["order_item_status"]
          unit_price?: number
          vat_rate_snapshot?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_added_by_waiter_id_fkey"
            columns: ["added_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_cancelled_by_waiter_id_fkey"
            columns: ["cancelled_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_deleted_by_waiter_id_fkey"
            columns: ["deleted_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          prepared_at: string | null
          served_at: string | null
          session_id: string
          status: Database["public"]["Enums"]["order_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          prepared_at?: string | null
          served_at?: string | null
          session_id: string
          status?: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          prepared_at?: string | null
          served_at?: string | null
          session_id?: string
          status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "orders_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "table_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_items: {
        Row: {
          amount_paid: number
          created_at: string
          id: string
          order_item_id: string
          payment_id: string
          quantity_paid: number
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          created_at?: string
          id?: string
          order_item_id: string
          payment_id: string
          quantity_paid: number
        }
        Update: {
          amount_paid?: number
          created_at?: string
          id?: string
          order_item_id?: string
          payment_id?: string
          quantity_paid?: number
        }
        Relationships: [
          {
            foreignKeyName: "payment_items_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_items_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_voids: {
        Row: {
          id: string
          payment_id: string
          reason: string
          restaurant_id: string
          voided_at: string
          voided_by: string
          voided_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          payment_id: string
          reason: string
          restaurant_id: string
          voided_at?: string
          voided_by: string
          voided_by_name?: string | null
        }
        Update: {
          id?: string
          payment_id?: string
          reason?: string
          restaurant_id?: string
          voided_at?: string
          voided_by?: string
          voided_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_voids_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_voids_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          cash_session_id: string | null
          discount_amount: number
          discount_reason: string | null
          id: string
          method: Database["public"]["Enums"]["payment_method"]
          paid_by_waiter_id: string | null
          processed_at: string
          restaurant_id: string | null
          session_id: string
          tip: number | null
          voided: boolean
        }
        ComputedFields: never
        Insert: {
          amount: number
          cash_session_id?: string | null
          discount_amount?: number
          discount_reason?: string | null
          id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          paid_by_waiter_id?: string | null
          processed_at?: string
          restaurant_id?: string | null
          session_id: string
          tip?: number | null
          voided?: boolean
        }
        Update: {
          amount?: number
          cash_session_id?: string | null
          discount_amount?: number
          discount_reason?: string | null
          id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          paid_by_waiter_id?: string | null
          processed_at?: string
          restaurant_id?: string | null
          session_id?: string
          tip?: number | null
          voided?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "payments_cash_session_id_fkey"
            columns: ["cash_session_id"]
            isOneToOne: false
            referencedRelation: "cash_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_paid_by_waiter_id_fkey"
            columns: ["paid_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "table_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          allow_demo_restaurants: boolean
          base_domain: string
          created_at: string
          id: number
          logo_url: string | null
          maintenance_mode: boolean
          platform_name: string
          primary_color: string | null
          secondary_color: string | null
          support_email: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_demo_restaurants?: boolean
          base_domain?: string
          created_at?: string
          id?: number
          logo_url?: string | null
          maintenance_mode?: boolean
          platform_name?: string
          primary_color?: string | null
          secondary_color?: string | null
          support_email?: string | null
          updated_at?: string
        }
        Update: {
          allow_demo_restaurants?: boolean
          base_domain?: string
          created_at?: string
          id?: number
          logo_url?: string | null
          maintenance_mode?: boolean
          platform_name?: string
          primary_color?: string | null
          secondary_color?: string | null
          support_email?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      print_jobs: {
        Row: {
          attempts: number
          content: Json | null
          created_at: string
          data: Json | null
          destination: string | null
          error_message: string | null
          id: string
          last_successful_print: string | null
          payload_json: Json | null
          printed_at: string | null
          printer_id: string | null
          restaurant_id: string
          session_id: string | null
          station: string | null
          status: string
          template_type: string | null
          type: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          content?: Json | null
          created_at?: string
          data?: Json | null
          destination?: string | null
          error_message?: string | null
          id?: string
          last_successful_print?: string | null
          payload_json?: Json | null
          printed_at?: string | null
          printer_id?: string | null
          restaurant_id: string
          session_id?: string | null
          station?: string | null
          status?: string
          template_type?: string | null
          type?: string | null
        }
        Update: {
          attempts?: number
          content?: Json | null
          created_at?: string
          data?: Json | null
          destination?: string | null
          error_message?: string | null
          id?: string
          last_successful_print?: string | null
          payload_json?: Json | null
          printed_at?: string | null
          printer_id?: string | null
          restaurant_id?: string
          session_id?: string | null
          station?: string | null
          status?: string
          template_type?: string | null
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "print_jobs_printer_id_fkey"
            columns: ["printer_id"]
            isOneToOne: false
            referencedRelation: "printers"
            referencedColumns: ["id"]
          },
        ]
      }
      printers: {
        Row: {
          active: boolean
          bridge_token: string | null
          bridge_url: string | null
          connection_mode: string
          created_at: string
          endpoint_path: string | null
          id: string
          ip_address: string | null
          last_connected_at: string | null
          last_printed_at: string | null
          name: string
          port: number | null
          protocol: string
          restaurant_id: string
          station: Database["public"]["Enums"]["printer_station"]
          stations: string[]
          type: Database["public"]["Enums"]["printer_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bridge_token?: string | null
          bridge_url?: string | null
          connection_mode?: string
          created_at?: string
          endpoint_path?: string | null
          id?: string
          ip_address?: string | null
          last_connected_at?: string | null
          last_printed_at?: string | null
          name: string
          port?: number | null
          protocol?: string
          restaurant_id: string
          station?: Database["public"]["Enums"]["printer_station"]
          stations?: string[]
          type?: Database["public"]["Enums"]["printer_type"]
          updated_at?: string
        }
        Update: {
          active?: boolean
          bridge_token?: string | null
          bridge_url?: string | null
          connection_mode?: string
          created_at?: string
          endpoint_path?: string | null
          id?: string
          ip_address?: string | null
          last_connected_at?: string | null
          last_printed_at?: string | null
          name?: string
          port?: number | null
          protocol?: string
          restaurant_id?: string
          station?: Database["public"]["Enums"]["printer_station"]
          stations?: string[]
          type?: Database["public"]["Enums"]["printer_type"]
          updated_at?: string
        }
        Relationships: []
      }
      production_stations: {
        Row: {
          active: boolean
          color: string
          created_at: string
          id: string
          name: string
          printer_id: string | null
          restaurant_id: string
          sort_order: number
          station: Database["public"]["Enums"]["order_station"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color?: string
          created_at?: string
          id?: string
          name: string
          printer_id?: string | null
          restaurant_id: string
          sort_order?: number
          station?: Database["public"]["Enums"]["order_station"]
          updated_at?: string
        }
        Update: {
          active?: boolean
          color?: string
          created_at?: string
          id?: string
          name?: string
          printer_id?: string | null
          restaurant_id?: string
          sort_order?: number
          station?: Database["public"]["Enums"]["order_station"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_stations_printer_id_fkey"
            columns: ["printer_id"]
            isOneToOne: false
            referencedRelation: "printers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_stations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          last_sign_in_at: string | null
          name: string
          restaurant_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          id: string
          last_sign_in_at?: string | null
          name: string
          restaurant_id?: string | null
          status?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          last_sign_in_at?: string | null
          name?: string
          restaurant_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      refunds: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          created_by_name: string | null
          id: string
          method: string
          payment_id: string
          reason: string
          restaurant_id: string
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          id?: string
          method?: string
          payment_id: string
          reason: string
          restaurant_id: string
          session_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          id?: string
          method?: string
          payment_id?: string
          reason?: string
          restaurant_id?: string
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refunds_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refunds_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "table_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      reservations: {
        Row: {
          created_at: string
          external_id: string | null
          external_source: string | null
          guest_email: string | null
          guest_name: string
          guest_phone: string | null
          id: string
          notes: string | null
          party_size: number
          restaurant_id: string
          scheduled_time: string
          source: Database["public"]["Enums"]["reservation_source"]
          status: Database["public"]["Enums"]["reservation_status"]
          table_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id?: string | null
          external_source?: string | null
          guest_email?: string | null
          guest_name: string
          guest_phone?: string | null
          id?: string
          notes?: string | null
          party_size?: number
          restaurant_id: string
          scheduled_time: string
          source?: Database["public"]["Enums"]["reservation_source"]
          status?: Database["public"]["Enums"]["reservation_status"]
          table_id?: string | null
        }
        Update: {
          created_at?: string
          external_id?: string | null
          external_source?: string | null
          guest_email?: string | null
          guest_name?: string
          guest_phone?: string | null
          id?: string
          notes?: string | null
          party_size?: number
          restaurant_id?: string
          scheduled_time?: string
          source?: Database["public"]["Enums"]["reservation_source"]
          status?: Database["public"]["Enums"]["reservation_status"]
          table_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reservations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservations_table_id_fkey"
            columns: ["table_id"]
            isOneToOne: false
            referencedRelation: "tables"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_hours: {
        Row: {
          closed: boolean
          created_at: string
          day_of_week: number
          dinner_close: string | null
          dinner_open: string | null
          id: string
          lunch_close: string | null
          lunch_open: string | null
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed?: boolean
          created_at?: string
          day_of_week: number
          dinner_close?: string | null
          dinner_open?: string | null
          id?: string
          lunch_close?: string | null
          lunch_open?: string | null
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          closed?: boolean
          created_at?: string
          day_of_week?: number
          dinner_close?: string | null
          dinner_open?: string | null
          id?: string
          lunch_close?: string | null
          lunch_open?: string | null
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurant_modules: {
        Row: {
          analytics_enabled: boolean
          created_at: string
          id: string
          kitchen_bar_enabled: boolean
          menu_enabled: boolean
          payments_enabled: boolean
          pos_enabled: boolean
          printing_enabled: boolean
          public_booking_enabled: boolean
          reservations_enabled: boolean
          restaurant_id: string
          tickets_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          analytics_enabled?: boolean
          created_at?: string
          id?: string
          kitchen_bar_enabled?: boolean
          menu_enabled?: boolean
          payments_enabled?: boolean
          pos_enabled?: boolean
          printing_enabled?: boolean
          public_booking_enabled?: boolean
          reservations_enabled?: boolean
          restaurant_id: string
          tickets_enabled?: boolean
          updated_at?: string
        }
        Update: {
          analytics_enabled?: boolean
          created_at?: string
          id?: string
          kitchen_bar_enabled?: boolean
          menu_enabled?: boolean
          payments_enabled?: boolean
          pos_enabled?: boolean
          printing_enabled?: boolean
          public_booking_enabled?: boolean
          reservations_enabled?: boolean
          restaurant_id?: string
          tickets_enabled?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_modules_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_reservation_settings: {
        Row: {
          buffer_minutes: number
          created_at: string
          default_duration_minutes: number
          id: string
          max_lead_days: number
          max_online_party_size: number
          min_lead_minutes: number
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buffer_minutes?: number
          created_at?: string
          default_duration_minutes?: number
          id?: string
          max_lead_days?: number
          max_online_party_size?: number
          min_lead_minutes?: number
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          buffer_minutes?: number
          created_at?: string
          default_duration_minutes?: number
          id?: string
          max_lead_days?: number
          max_online_party_size?: number
          min_lead_minutes?: number
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurant_special_days: {
        Row: {
          closed: boolean
          created_at: string
          date: string
          dinner_close: string | null
          dinner_open: string | null
          id: string
          lunch_close: string | null
          lunch_open: string | null
          note: string | null
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed?: boolean
          created_at?: string
          date: string
          dinner_close?: string | null
          dinner_open?: string | null
          id?: string
          lunch_close?: string | null
          lunch_open?: string | null
          note?: string | null
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          closed?: boolean
          created_at?: string
          date?: string
          dinner_close?: string | null
          dinner_open?: string | null
          id?: string
          lunch_close?: string | null
          lunch_open?: string | null
          note?: string | null
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurant_users: {
        Row: {
          created_at: string
          restaurant_id: string
          role: Database["public"]["Enums"]["restaurant_role"]
          status: Database["public"]["Enums"]["restaurant_user_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          restaurant_id: string
          role?: Database["public"]["Enums"]["restaurant_role"]
          status?: Database["public"]["Enums"]["restaurant_user_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          restaurant_id?: string
          role?: Database["public"]["Enums"]["restaurant_role"]
          status?: Database["public"]["Enums"]["restaurant_user_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_users_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants: {
        Row: {
          address: string | null
          city: string | null
          commercial_name: string | null
          country: string | null
          created_at: string
          currency: string
          email: string | null
          id: string
          invoice_series_prefix: string | null
          invoicing_enabled: boolean
          legal_name: string | null
          logo_url: string | null
          name: string
          phone: string | null
          postal_code: string | null
          primary_color: string | null
          print_cancellation_ticket: boolean
          production_start_date: string | null
          province: string | null
          require_cancellation_reason: boolean
          secondary_color: string | null
          slug: string
          status: Database["public"]["Enums"]["restaurant_status"]
          tax_id: string | null
          timezone: string
          type: Database["public"]["Enums"]["restaurant_type"]
          updated_at: string
          uses_kds: boolean
          waiters_can_cancel_items: boolean
          waiters_can_invoice: boolean
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          commercial_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          invoice_series_prefix?: string | null
          invoicing_enabled?: boolean
          legal_name?: string | null
          logo_url?: string | null
          name: string
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          print_cancellation_ticket?: boolean
          production_start_date?: string | null
          province?: string | null
          require_cancellation_reason?: boolean
          secondary_color?: string | null
          slug: string
          status?: Database["public"]["Enums"]["restaurant_status"]
          tax_id?: string | null
          timezone?: string
          type?: Database["public"]["Enums"]["restaurant_type"]
          updated_at?: string
          uses_kds?: boolean
          waiters_can_cancel_items?: boolean
          waiters_can_invoice?: boolean
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          commercial_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          invoice_series_prefix?: string | null
          invoicing_enabled?: boolean
          legal_name?: string | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          print_cancellation_ticket?: boolean
          production_start_date?: string | null
          province?: string | null
          require_cancellation_reason?: boolean
          secondary_color?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["restaurant_status"]
          tax_id?: string | null
          timezone?: string
          type?: Database["public"]["Enums"]["restaurant_type"]
          updated_at?: string
          uses_kds?: boolean
          waiters_can_cancel_items?: boolean
          waiters_can_invoice?: boolean
          website?: string | null
        }
        Relationships: []
      }
      table_groups: {
        Row: {
          active_session_id: string | null
          created_at: string
          default_capacity: number
          id: string
          max_capacity: number
          min_capacity: number
          name: string
          restaurant_id: string
          updated_at: string
          zone: string | null
        }
        ComputedFields: never
        Insert: {
          active_session_id?: string | null
          created_at?: string
          default_capacity?: number
          id?: string
          max_capacity?: number
          min_capacity?: number
          name?: string
          restaurant_id: string
          updated_at?: string
          zone?: string | null
        }
        Update: {
          active_session_id?: string | null
          created_at?: string
          default_capacity?: number
          id?: string
          max_capacity?: number
          min_capacity?: number
          name?: string
          restaurant_id?: string
          updated_at?: string
          zone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "table_groups_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      table_sessions: {
        Row: {
          closed_at: string | null
          closed_by_waiter_id: string | null
          group_id: string | null
          guest_count: number
          id: string
          opened_by_waiter_id: string | null
          reservation_id: string | null
          restaurant_id: string
          started_at: string
          status: Database["public"]["Enums"]["session_status"]
          table_id: string
          ticket_number: number | null
          total_amount: number
          waiter_id: string | null
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          closed_by_waiter_id?: string | null
          group_id?: string | null
          guest_count?: number
          id?: string
          opened_by_waiter_id?: string | null
          reservation_id?: string | null
          restaurant_id: string
          started_at?: string
          status?: Database["public"]["Enums"]["session_status"]
          table_id: string
          ticket_number?: number | null
          total_amount?: number
          waiter_id?: string | null
        }
        Update: {
          closed_at?: string | null
          closed_by_waiter_id?: string | null
          group_id?: string | null
          guest_count?: number
          id?: string
          opened_by_waiter_id?: string | null
          reservation_id?: string | null
          restaurant_id?: string
          started_at?: string
          status?: Database["public"]["Enums"]["session_status"]
          table_id?: string
          ticket_number?: number | null
          total_amount?: number
          waiter_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "table_sessions_closed_by_waiter_id_fkey"
            columns: ["closed_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "table_sessions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "table_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "table_sessions_opened_by_waiter_id_fkey"
            columns: ["opened_by_waiter_id"]
            isOneToOne: false
            referencedRelation: "waiters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "table_sessions_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: false
            referencedRelation: "reservations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "table_sessions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "table_sessions_table_id_fkey"
            columns: ["table_id"]
            isOneToOne: false
            referencedRelation: "tables"
            referencedColumns: ["id"]
          },
        ]
      }
      tables: {
        Row: {
          active: boolean
          capacity: number
          created_at: string
          group_id: string | null
          height: number
          id: string
          max_capacity: number
          min_capacity: number
          number: string
          position_x: number | null
          position_y: number | null
          restaurant_id: string
          rotation: number
          section: string
          status: Database["public"]["Enums"]["table_status"]
          width: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          capacity?: number
          created_at?: string
          group_id?: string | null
          height?: number
          id?: string
          max_capacity?: number
          min_capacity?: number
          number: string
          position_x?: number | null
          position_y?: number | null
          restaurant_id: string
          rotation?: number
          section?: string
          status?: Database["public"]["Enums"]["table_status"]
          width?: number
        }
        Update: {
          active?: boolean
          capacity?: number
          created_at?: string
          group_id?: string | null
          height?: number
          id?: string
          max_capacity?: number
          min_capacity?: number
          number?: string
          position_x?: number | null
          position_y?: number | null
          restaurant_id?: string
          rotation?: number
          section?: string
          status?: Database["public"]["Enums"]["table_status"]
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "tables_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "table_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tables_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_items: {
        Row: {
          created_at: string
          id: string
          order_item_id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_item_id: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          id?: string
          order_item_id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_items_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_items_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "kitchen_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_templates: {
        Row: {
          active: boolean
          blocks: NonNullable<Json>
          created_at: string
          id: string
          is_default: boolean
          kind: string
          name: string
          paper_width: number
          restaurant_id: string
          settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          blocks?: NonNullable<Json>
          created_at?: string
          id?: string
          is_default?: boolean
          kind: string
          name: string
          paper_width?: number
          restaurant_id: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          active?: boolean
          blocks?: NonNullable<Json>
          created_at?: string
          id?: string
          is_default?: boolean
          kind?: string
          name?: string
          paper_width?: number
          restaurant_id?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_templates_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
      waiters: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          pin: string
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          pin: string
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          pin?: string
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      zones: {
        Row: {
          active: boolean
          color: string | null
          created_at: string
          display_order: number
          id: string
          name: string
          restaurant_id: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name: string
          restaurant_id: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          restaurant_id?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_invoice: { Args: { _invoice: string }; Returns: Json }
      admin_reset_invoicing: { Args: { _restaurant: string }; Returns: Json }
      can_access_restaurant: { Args: { _restaurant: string }; Returns: boolean }
      can_manage_branding_path: { Args: { _name: string }; Returns: boolean }
      cancel_order_item: {
        Args: { _item: string; _reason: string; _waiter?: string }
        Returns: Json
      }
      cash_session_summary: { Args: { _session: string }; Returns: Json }
      cleanup_ghost_sessions: { Args: { _restaurant: string }; Returns: number }
      clear_closed_kitchen_tickets: {
        Args: { _restaurant: string }
        Returns: number
      }
      close_cash_session: {
        Args: {
          _counted_amount: number
          _denominations?: Json
          _notes?: string
          _session: string
          _signature?: string
          _signed_by_name?: string
        }
        Returns: {
          card_sales: number
          cash_in_total: number
          cash_out_total: number
          cash_sales: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          counted_amount: number | null
          created_at: string
          denominations: Json | null
          difference: number | null
          expected_amount: number | null
          id: string
          notes: string | null
          opened_at: string
          opened_by: string
          opened_by_name: string | null
          opening_amount: number
          other_sales: number
          register_id: string
          restaurant_id: string
          signature: string | null
          signed_by_name: string | null
          status: string
          tips_card: number
          tips_cash: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "cash_sessions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      combine_tables: {
        Args: { _restaurant: string; _table_ids: string[] }
        Returns: string
      }
      current_cash_session: {
        Args: { _restaurant: string }
        Returns: {
          card_sales: number
          cash_in_total: number
          cash_out_total: number
          cash_sales: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          counted_amount: number | null
          created_at: string
          denominations: Json | null
          difference: number | null
          expected_amount: number | null
          id: string
          notes: string | null
          opened_at: string
          opened_by: string
          opened_by_name: string | null
          opening_amount: number
          other_sales: number
          register_id: string
          restaurant_id: string
          signature: string | null
          signed_by_name: string | null
          status: string
          tips_card: number
          tips_cash: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "cash_sessions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      delete_category_with_products: {
        Args: { _category: string; _restaurant: string }
        Returns: Json
      }
      delete_menu_item_safe: { Args: { _item: string }; Returns: Json }
      delete_modifier_group_safe: { Args: { _group: string }; Returns: Json }
      delete_modifier_safe: { Args: { _modifier: string }; Returns: Json }
      delete_order_item: {
        Args: { _item: string; _reason: string; _waiter?: string }
        Returns: Json
      }
      delete_production_station_safe: {
        Args: { _station: string }
        Returns: Json
      }
      delete_table_safe: { Args: { _table: string }; Returns: Json }
      delete_waiter_safe: {
        Args: { _restaurant: string; _waiter: string }
        Returns: undefined
      }
      get_tenant_by_slug: {
        Args: { _slug: string }
        Returns: {
          analytics_enabled: boolean
          kitchen_bar_enabled: boolean
          menu_enabled: boolean
          name: string
          payments_enabled: boolean
          pos_enabled: boolean
          printing_enabled: boolean
          public_booking_enabled: boolean
          reservations_enabled: boolean
          restaurant_id: string
          slug: string
          status: Database["public"]["Enums"]["restaurant_status"]
          tickets_enabled: boolean
          type: Database["public"]["Enums"]["restaurant_type"]
        }[]
      }
      get_user_restaurant_id: { Args: { _user_id: string }; Returns: string }
      get_user_restaurants: {
        Args: { _user: string }
        Returns: {
          name: string
          restaurant_id: string
          role: Database["public"]["Enums"]["restaurant_role"]
          slug: string
          status: Database["public"]["Enums"]["restaurant_user_status"]
        }[]
      }
      has_restaurant_role: {
        Args: {
          _restaurant: string
          _role: Database["public"]["Enums"]["restaurant_role"]
          _user: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_restaurant_member: {
        Args: { _restaurant: string; _user: string }
        Returns: boolean
      }
      issue_invoice_number: {
        Args: {
          _restaurant: string
          _type: Database["public"]["Enums"]["invoice_type"]
        }
        Returns: {
          invoice_number: string
          prefix: string
          series_id: string
          v_seq: number
          v_year: number
        }[]
      }
      list_global_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          global_roles: Database["public"]["Enums"]["user_role"][]
          last_sign_in_at: string
          name: string
          restaurants: Json
          status: string
          user_id: string
        }[]
      }
      list_restaurant_members: {
        Args: { _restaurant: string }
        Returns: {
          created_at: string
          email: string
          name: string
          role: Database["public"]["Enums"]["restaurant_role"]
          status: Database["public"]["Enums"]["restaurant_user_status"]
          user_id: string
        }[]
      }
      mark_order_item_complimentary: {
        Args: { _item: string; _reason?: string; _waiter?: string }
        Returns: Json
      }
      menu_item_has_history: { Args: { _item: string }; Returns: boolean }
      modifier_has_history: { Args: { _modifier: string }; Returns: boolean }
      open_cash_session: {
        Args: {
          _notes?: string
          _opening_amount: number
          _register: string
          _restaurant: string
        }
        Returns: {
          card_sales: number
          cash_in_total: number
          cash_out_total: number
          cash_sales: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          counted_amount: number | null
          created_at: string
          denominations: Json | null
          difference: number | null
          expected_amount: number | null
          id: string
          notes: string | null
          opened_at: string
          opened_by: string
          opened_by_name: string | null
          opening_amount: number
          other_sales: number
          register_id: string
          restaurant_id: string
          signature: string | null
          signed_by_name: string | null
          status: string
          tips_card: number
          tips_cash: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "cash_sessions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      process_payment: {
        Args: {
          _amount: number
          _discount?: number
          _discount_reason?: string
          _items?: Json
          _method: Database["public"]["Enums"]["payment_method"]
          _session_id: string
          _tip?: number
        }
        Returns: Json
      }
      recalc_table_group: { Args: { _group: string }; Returns: undefined }
      register_cash_movement: {
        Args: {
          _amount: number
          _notes?: string
          _reason: string
          _session: string
          _type: string
        }
        Returns: {
          amount: number
          created_at: string
          created_by: string
          created_by_name: string | null
          id: string
          notes: string | null
          reason: string
          restaurant_id: string
          session_id: string
          type: string
        }
        SetofOptions: {
          from: "*"
          to: "cash_movements"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reset_restaurant_operations: {
        Args: { _restaurant: string }
        Returns: Json
      }
      reset_restaurant_production: {
        Args: { _restaurant: string }
        Returns: Json
      }
      resolve_caller_role: { Args: { _restaurant: string }; Returns: string }
      sales_ledger: {
        Args: { _from: string; _restaurant: string; _to: string }
        Returns: Json
      }
      session_has_real_activity: {
        Args: { _session: string }
        Returns: boolean
      }
      split_table_group: { Args: { _group: string }; Returns: undefined }
      unlink_restaurant_user: {
        Args: { _restaurant: string; _user: string }
        Returns: undefined
      }
      unmark_order_item_complimentary: {
        Args: { _item: string; _waiter?: string }
        Returns: Json
      }
      void_payment: {
        Args: { _payment: string; _reason: string }
        Returns: Json
      }
      wipe_restaurant_floor: { Args: { _restaurant: string }; Returns: Json }
      wipe_restaurant_menu: { Args: { _restaurant: string }; Returns: Json }
    }
    Enums: {
      floor_element_type:
        | "bar"
        | "wall"
        | "separator"
        | "text"
        | "zone_block"
        | "decoration"
      invoice_status: "emitida" | "rectificada" | "anulada"
      invoice_type: "simplificado" | "completa" | "rectificativa"
      order_course: "unassigned" | "primeros" | "segundos" | "postres"
      order_item_status:
        | "pending"
        | "sent"
        | "preparing"
        | "ready"
        | "served"
        | "cancelled"
      order_station: "kitchen" | "bar"
      order_status: "pending" | "preparing" | "ready" | "served" | "cancelled"
      payment_method: "cash" | "card" | "split"
      printer_station: "cocina" | "barra" | "tickets"
      printer_type: "browser_print" | "network" | "escpos" | "epson_epos"
      rectification_reason:
        | "datos_cliente"
        | "importe"
        | "devolucion"
        | "anulacion_parcial"
        | "otro"
      reservation_source:
        | "manual"
        | "phone"
        | "walkin"
        | "covermanager"
        | "restoo"
      reservation_status:
        | "pending"
        | "pending_confirmation"
        | "confirmed"
        | "seated"
        | "completed"
        | "cancelled"
        | "no_show"
      restaurant_role: "restaurant_admin" | "manager" | "waiter"
      restaurant_status: "active" | "inactive"
      restaurant_type: "production" | "demo"
      restaurant_user_status: "active" | "inactive"
      session_status: "active" | "billing" | "closed"
      table_status: "available" | "occupied" | "reserved" | "needs_attention"
      user_role: "admin" | "manager" | "waiter" | "platform_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      floor_element_type: [
        "bar",
        "wall",
        "separator",
        "text",
        "zone_block",
        "decoration",
      ],
      invoice_status: ["emitida", "rectificada", "anulada"],
      invoice_type: ["simplificado", "completa", "rectificativa"],
      order_course: ["unassigned", "primeros", "segundos", "postres"],
      order_item_status: [
        "pending",
        "sent",
        "preparing",
        "ready",
        "served",
        "cancelled",
      ],
      order_station: ["kitchen", "bar"],
      order_status: ["pending", "preparing", "ready", "served", "cancelled"],
      payment_method: ["cash", "card", "split"],
      printer_station: ["cocina", "barra", "tickets"],
      printer_type: ["browser_print", "network", "escpos", "epson_epos"],
      rectification_reason: [
        "datos_cliente",
        "importe",
        "devolucion",
        "anulacion_parcial",
        "otro",
      ],
      reservation_source: [
        "manual",
        "phone",
        "walkin",
        "covermanager",
        "restoo",
      ],
      reservation_status: [
        "pending",
        "pending_confirmation",
        "confirmed",
        "seated",
        "completed",
        "cancelled",
        "no_show",
      ],
      restaurant_role: ["restaurant_admin", "manager", "waiter"],
      restaurant_status: ["active", "inactive"],
      restaurant_type: ["production", "demo"],
      restaurant_user_status: ["active", "inactive"],
      session_status: ["active", "billing", "closed"],
      table_status: ["available", "occupied", "reserved", "needs_attention"],
      user_role: ["admin", "manager", "waiter", "platform_admin"],
    },
  },
} as const
