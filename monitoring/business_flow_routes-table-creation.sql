CREATE TABLE business_flow_routes (
    id SERIAL PRIMARY KEY,
    flow_name VARCHAR(50) UNIQUE NOT NULL, -- e.g., 'checkout', 'shipping'
    endpoint_routes TEXT NOT NULL,            -- e.g., '/api/a|/api/b'
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);