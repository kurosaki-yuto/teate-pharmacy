-- ============================================
-- 手当薬局 データベーススキーマ
-- Supabase (PostgreSQL) 用
-- ============================================

-- ユーザー
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  line_user_id VARCHAR(255) UNIQUE,
  name VARCHAR(255),
  age INTEGER,
  gender VARCHAR(20),
  height DECIMAL(5,2),
  weight DECIMAL(5,2),
  constitution_type VARCHAR(20), -- wood/fire/earth/metal/water
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- キャラクター
CREATE TABLE characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL,        -- 木/火/土/金/水
  stage INTEGER DEFAULT 1,          -- 進化段階 1-3
  evolution_points INTEGER DEFAULT 0,
  current_mood VARCHAR(20),         -- excellent/good/normal/poor/critical
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- 疲労チェック記録
CREATE TABLE health_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  check_type VARCHAR(20),           -- initial/regular/before/after
  fatigue_score INTEGER,            -- 0-100
  sleep_quality VARCHAR(10),        -- good/normal/bad
  mood_score INTEGER,               -- 1-5
  appetite VARCHAR(10),             -- good/normal/bad
  symptoms TEXT[],                  -- 選択された症状
  compared_to_last VARCHAR(20),     -- improved/same/worse
  related_purchase_id UUID,         -- ビフォーアフター紐付け
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 商品
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(20) NOT NULL,    -- kampo/supplement/tea/goods
  description TEXT,
  price INTEGER,                    -- 円
  trial_price INTEGER,              -- お試し価格
  target_constitutions TEXT[],      -- 対象体質タイプ
  target_symptoms TEXT[],           -- 対象症状
  seasonal_boost VARCHAR(20)[],     -- 効果が高い季節
  usage_duration_days INTEGER,      -- 推定使用日数
  image_url VARCHAR(500),
  stripe_price_id VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 購入履歴
CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  purchase_type VARCHAR(20),        -- single/subscription
  stripe_payment_id VARCHAR(255),
  amount INTEGER,
  before_check_id UUID REFERENCES health_checks(id),
  after_check_id UUID REFERENCES health_checks(id),
  estimated_finish_date DATE,
  status VARCHAR(20) DEFAULT 'pending', -- pending/paid/shipped/delivered
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AIチャット履歴
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20),                 -- user/assistant
  content TEXT,
  recommended_product_ids UUID[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 薬局（マルチテナント対応・将来拡張）
CREATE TABLE pharmacies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  owner_name VARCHAR(255),
  address TEXT,
  line_official_account_id VARCHAR(255),
  plan VARCHAR(20),                 -- basic/standard/premium
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- インデックス
CREATE INDEX idx_health_checks_user_id ON health_checks(user_id);
CREATE INDEX idx_health_checks_created_at ON health_checks(created_at);
CREATE INDEX idx_purchases_user_id ON purchases(user_id);
CREATE INDEX idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_is_active ON products(is_active);

-- RLS（Row Level Security）
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
