CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    link TEXT NOT NULL DEFAULT '#'
);

CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subscribers (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO projects (title, description, link)
SELECT * FROM (VALUES
    ('Business Portfolio', 'Professional portfolio website.', '#'),
    ('School Management', 'Manage school operations.', '#'),
    ('AI Study Assistant', 'Your smart learning buddy.', '#')
) AS seed(title, description, link)
WHERE NOT EXISTS (SELECT 1 FROM projects);
