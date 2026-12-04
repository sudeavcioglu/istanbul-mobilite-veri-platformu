-- Oturum 4 | AI'ın görünümü
-- AI asistanının yazdığı CREATE OR REPLACE VIEW trafik_api_ai ifadesi bu satırların altına yapıştırılır.
-- Dosya kaydedilir (Ctrl+S) ve test dosyası çalışır: .read oturumlar/04/b2_ai_testi.sql

CREATE OR REPLACE VIEW trafik_api_ai AS
SELECT
    DATE_TIME,
    GEOHASH,
    LATITUDE,
    LONGITUDE,
    MINIMUM_SPEED,
    MAXIMUM_SPEED,
    AVERAGE_SPEED,
    NUMBER_OF_VEHICLES,
    _kaynak_dosya,
    _cekim_zamani
FROM trafik_api;