// src/types.ts

// ---- PHASE ----
export type PhaseStatus =
  | "not_started"
  | "in_progress"
  | "blocked"
  | "done";

export interface Phase {
  id: number;
  name: string;
  status: PhaseStatus;
  sort_order?: number;
  start_date?: string | null;
  end_date?: string | null;
}

// ---- PARA BİRİMİ ----
export type CurrencyCode = "TRY" | "USD" | "EUR";

// ---- EXPENSE ----
// Saat girilirse hours dolar; houry_rate = amount / hours olarak hesaplanabilir.
// Saat girilmezse sadece amount geçerli olur.
// currency sadece etikettir; şu an kur çevrimi yapılmıyor.
export interface Expense {
  id: string;
  label: string;              // Harcama kalemi adı (örn. "Danışmanlık")
  amount: number;             // Tutar
  date: string;               // YYYY-MM-DD (veya ISO tarih stringi)
  currency?: CurrencyCode;    // Para birimi (örn. "TRY", "USD", "EUR")

  hours?: number | null;      // (opsiyonel) Çalışılan saat
  hourly_rate?: number | null; // (opsiyonel) amount / hours
}

// ---- PROJECT ----
export interface Project {
  id: number;
  name: string;
  description?: string | null;
  department_id?: number | null;
  created_at?: string;
  start_date?: string | null;
  end_date?: string | null;

  phases?: Phase[];

  // İlerleme yüzdesi
  percent_done?: number | null;

  // Projeye bağlı harcamalar
  expenses?: Expense[];
}