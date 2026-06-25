CREATE DATABASE IF NOT EXISTS lz_house_rental DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lz_house_rental;

DROP TABLE IF EXISTS operation_log;
DROP TABLE IF EXISTS subsidy_record;
DROP TABLE IF EXISTS subsidy_rule;
DROP TABLE IF EXISTS lease_contract;
DROP TABLE IF EXISTS house_info;
DROP TABLE IF EXISTS owner_info;
DROP TABLE IF EXISTS sys_user;
DROP TABLE IF EXISTS sys_role;

CREATE TABLE sys_role (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    role_code VARCHAR(30) NOT NULL UNIQUE,
    role_name VARCHAR(50) NOT NULL,
    remark VARCHAR(255)
);

CREATE TABLE sys_user (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    real_name VARCHAR(50) NOT NULL,
    role_code VARCHAR(30) NOT NULL,
    phone VARCHAR(20),
    status TINYINT NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE owner_info (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    owner_name VARCHAR(50) NOT NULL,
    id_card VARCHAR(30) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    bank_card VARCHAR(30),
    contact_address VARCHAR(200),
    credit_level VARCHAR(10) DEFAULT 'B',
    audit_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE house_info (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    owner_id BIGINT NOT NULL,
    district VARCHAR(30) NOT NULL,
    address VARCHAR(255) NOT NULL,
    area DECIMAL(10,2) NOT NULL,
    house_type VARCHAR(20) NOT NULL,
    decoration_level VARCHAR(20),
    monthly_rent DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    remark VARCHAR(255),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_house_owner FOREIGN KEY (owner_id) REFERENCES owner_info(id)
);

CREATE TABLE lease_contract (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    contract_no VARCHAR(50) NOT NULL UNIQUE,
    house_id BIGINT NOT NULL,
    tenant_user_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    monthly_rent DECIMAL(10,2) NOT NULL,
    deposit DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_contract_house FOREIGN KEY (house_id) REFERENCES house_info(id),
    CONSTRAINT fk_contract_user FOREIGN KEY (tenant_user_id) REFERENCES sys_user(id)
);

CREATE TABLE subsidy_rule (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    employee_level VARCHAR(20) NOT NULL,
    district VARCHAR(30) NOT NULL,
    subsidy_rate DECIMAL(5,2) NOT NULL,
    rent_upper_limit DECIMAL(10,2) NOT NULL,
    policy_version VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subsidy_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    contract_id BIGINT NOT NULL,
    applicant_user_id BIGINT NOT NULL,
    employee_level VARCHAR(20) NOT NULL,
    subsidy_base DECIMAL(10,2) NOT NULL,
    subsidy_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    audit_comment VARCHAR(255),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_subsidy_contract FOREIGN KEY (contract_id) REFERENCES lease_contract(id),
    CONSTRAINT fk_subsidy_user FOREIGN KEY (applicant_user_id) REFERENCES sys_user(id)
);

CREATE TABLE operation_log (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    action_type VARCHAR(50) NOT NULL,
    action_detail VARCHAR(255) NOT NULL,
    ip_address VARCHAR(50),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_house_district_status ON house_info(district, status);
CREATE INDEX idx_lease_user_status ON lease_contract(tenant_user_id, status);
CREATE INDEX idx_subsidy_user_status ON subsidy_record(applicant_user_id, status);

CREATE OR REPLACE VIEW v_active_lease AS
SELECT
    lc.id,
    lc.contract_no,
    h.address,
    u.real_name AS tenant_name,
    lc.monthly_rent,
    lc.start_date,
    lc.end_date
FROM lease_contract lc
JOIN house_info h ON lc.house_id = h.id
JOIN sys_user u ON lc.tenant_user_id = u.id
WHERE lc.status = 'ACTIVE';

CREATE OR REPLACE VIEW v_subsidy_summary AS
SELECT
    DATE_FORMAT(created_at, '%Y-%m') AS month_key,
    employee_level,
    status,
    COUNT(*) AS record_count,
    SUM(subsidy_amount) AS total_amount
FROM subsidy_record
GROUP BY DATE_FORMAT(created_at, '%Y-%m'), employee_level, status;

DELIMITER $$

CREATE PROCEDURE sp_calc_subsidy(IN p_contract_id BIGINT)
BEGIN
    DECLARE v_user_id BIGINT;
    DECLARE v_house_id BIGINT;
    DECLARE v_rent DECIMAL(10,2);
    DECLARE v_district VARCHAR(30);
    DECLARE v_employee_level VARCHAR(20);
    DECLARE v_rate DECIMAL(5,2);
    DECLARE v_upper_limit DECIMAL(10,2);
    DECLARE v_base DECIMAL(10,2);
    DECLARE v_amount DECIMAL(10,2);

    SELECT tenant_user_id, house_id, monthly_rent
      INTO v_user_id, v_house_id, v_rent
      FROM lease_contract
     WHERE id = p_contract_id;

    SELECT district INTO v_district
      FROM house_info
     WHERE id = v_house_id;

    SET v_employee_level = '普通职工';

    SELECT subsidy_rate, rent_upper_limit
      INTO v_rate, v_upper_limit
      FROM subsidy_rule
     WHERE employee_level = v_employee_level
       AND district = v_district
     ORDER BY id DESC
     LIMIT 1;

    SET v_base = LEAST(v_rent, IFNULL(v_upper_limit, v_rent));
    SET v_amount = ROUND(v_base * IFNULL(v_rate, 0), 2);

    INSERT INTO subsidy_record (
        contract_id,
        applicant_user_id,
        employee_level,
        subsidy_base,
        subsidy_amount,
        status,
        audit_comment
    ) VALUES (
        p_contract_id,
        v_user_id,
        v_employee_level,
        v_base,
        v_amount,
        'PENDING',
        '系统自动计算生成'
    );
END$$

DELIMITER ;

INSERT INTO sys_role(role_code, role_name, remark) VALUES
('ADMIN', '系统管理员', '负责基础数据与权限管理'),
('OWNER', '房主用户', '负责房主与房源信息维护'),
('TENANT', '租房职工', '负责租赁申请与补助申请'),
('FINANCE', '财务审核员', '负责补助审核与拨付');

INSERT INTO sys_user(username, password, real_name, role_code, phone, status) VALUES
('admin', '123456', '系统管理员', 'ADMIN', '13900000001', 1),
('tenant01', '123456', '王晓丽', 'TENANT', '13900000002', 1),
('finance01', '123456', '刘会计', 'FINANCE', '13900000003', 1);

INSERT INTO owner_info(owner_name, id_card, phone, bank_card, contact_address, credit_level, audit_status) VALUES
('张建国', '620102197908081234', '13900010001', '622200000000000001', '兰州市城关区雁滩路', 'A', 'APPROVED'),
('马会芳', '620103198511062468', '13900010002', '622200000000000002', '兰州市七里河区西站十字', 'A', 'APPROVED'),
('李忠民', '620104197512037654', '13900010003', '622200000000000003', '兰州市安宁区培黎广场', 'B', 'APPROVED');

INSERT INTO house_info(owner_id, district, address, area, house_type, decoration_level, monthly_rent, status, remark) VALUES
(1, '城关区', '雁滩路某小区2-1-502', 68.00, '两室一厅', '简装', 1800.00, 'AVAILABLE', '邻近公交站'),
(2, '七里河区', '西站十字附近某家属院3-2-401', 82.00, '两室两厅', '中装', 2200.00, 'AVAILABLE', '靠近地铁口'),
(3, '安宁区', '大学城周边某公寓1-1-1203', 55.00, '一室一厅', '简装', 1600.00, 'AVAILABLE', '适合单人居住'),
(2, '西固区', '福利路某社区5-3-602', 60.00, '两室一厅', '普通', 1500.00, 'AVAILABLE', '生活配套齐全');

INSERT INTO subsidy_rule(employee_level, district, subsidy_rate, rent_upper_limit, policy_version) VALUES
('普通职工', '城关区', 0.40, 1800.00, 'V1.0'),
('普通职工', '七里河区', 0.40, 1800.00, 'V1.0'),
('骨干职工', '安宁区', 0.50, 2200.00, 'V1.0'),
('高层次人才', '城关区', 0.60, 3000.00, 'V1.0');
