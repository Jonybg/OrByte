import { BadRequestException } from '@nestjs/common';
import { memoryStorage } from 'multer';

const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp'];
const TAMANO_MAXIMO_BYTES = 10 * 1024 * 1024; // 5 MB

export const multerConfig = {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  storage: memoryStorage(),
  limits: {
    fileSize: TAMANO_MAXIMO_BYTES,
  },
  fileFilter: (
    _req: any,
    file: Express.Multer.File,
    callback: (error: Error | null, acceptFile: boolean) => void,
  ) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    if (!TIPOS_PERMITIDOS.includes(file.mimetype)) {
      return callback(
        new BadRequestException(
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          `Tipo de archivo no permitido: ${file.mimetype}. Se aceptan: jpg, png, webp`,
        ),
        false,
      );
    }
    callback(null, true);
  },
};