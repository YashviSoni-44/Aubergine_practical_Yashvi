# SQL statements
CREATE_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS universities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(512),
    country VARCHAR(255),
    alpha_two_code VARCHAR(5),
    state_province VARCHAR(255),
    domain VARCHAR(255),
    web_page VARCHAR(1024),
    source_country_fetched VARCHAR(255),
    UNIQUE KEY uq_uni (name(255), country, domain(255)),
    INDEX idx_country (country),
    INDEX idx_country_state (country, state_province)
);
"""

# Upsert using ON DUPLICATE KEY UPDATE
UPSERT_SQL = """
INSERT INTO universities
(name, country, alpha_two_code, state_province, domain, web_page, source_country_fetched)
VALUES (%s, %s, %s, %s, %s, %s, %s)
ON DUPLICATE KEY UPDATE
  alpha_two_code = VALUES(alpha_two_code),
  state_province = VALUES(state_province),
  web_page = VALUES(web_page),
  source_country_fetched = VALUES(source_country_fetched);
"""
