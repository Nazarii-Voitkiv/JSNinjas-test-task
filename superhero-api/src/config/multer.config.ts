import { diskStorage } from 'multer';
import { extname } from 'path';
import { UnsupportedMediaTypeException } from '@nestjs/common';

export const imageMulterOptions = {
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req: any, file: Express.Multer.File, cb: Function) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new UnsupportedMediaTypeException('Only image/* files are allowed'), false);
    }
    cb(null, true);
  },
  storage: diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      cb(null, unique + extname(file.originalname));
    },
  }),
};

