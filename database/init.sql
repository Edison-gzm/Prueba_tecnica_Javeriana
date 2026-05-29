---tabla de libros
CREATE TABLE IF NOT EXISTS books (
    isbn SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    knowledge_area VARCHAR(255) NOT NULL,
    available_copies INT NOT NULL DEFAULT 0
);

--- tabla de préstamos 
CREATE TABLE IF NOT EXISTS loans (
    id SERIAL PRIMARY KEY, 
    book_isbn INTEGER NOT NULL,
    user_id VARCHAR(20) NOT NULL,
    loan_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'ACTIVO',
    
    CONSTRAINT chk_status CHECK (status IN ('ACTIVO', 'DEVUELTO')),
    CONSTRAINT fk_books FOREIGN KEY (book_isbn) REFERENCES books(isbn) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE
);

--- Insertar unos libros de prueba iniciales
INSERT INTO books (title, knowledge_area, available_copies) VALUES
('Cien años de soledad', 'Literatura', 5),
('Introducción a los Algoritmos', 'Ingeniería', 2),
('Cálculo de una variable', 'Matemáticas', 0);