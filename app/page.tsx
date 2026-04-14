'use client';

import Image from "next/image";
import { 
  Box, TextField, Button, Typography, Paper, IconButton, 
  Dialog, DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import { useState } from "react";
import { Book, getBooks } from "./actions/bookActions";

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);

  async function loadBooks() {
    try {
      const books = await getBooks();
      setBooks(books);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  }

  useState(() => {
    loadBooks();
  }, []);

  return (
    <Box sx={{ maxWidth: 800, width: '100%', mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold' }} gutterBottom color="primary">
        Book Library
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="h6" color="textSecondary">
          Books:
        </Typography>
        {books.length === 0 ? (
          <Typography variant="h6" color="textSecondary">
            No books available. Please add some books to the library.
          </Typography>
        ) : (
          books.map((book) => (
            <Paper key={book.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="h6">Title: {book.title}</Typography>
                <Typography variant="body2" color="text.Secondary">Author: {book.author}</Typography>
              </Box>
            </Paper>
          ))
        )}
      </Box>
    </Box>
  );
}
