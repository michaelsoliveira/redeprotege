import { BadRequestException, Injectable, NotFoundException, PayloadTooLargeException } from '@nestjs/common';
import sharp from 'sharp';
import { PrismaService } from '../../common/prisma/prisma.service';

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const MAX_INPUT_PIXELS = 40_000_000; // ~ 7700×5200: barra "bombas de descompressão"
const MAX_DIMENSION = 1600;
const ACCEPTED_FORMATS = new Set(['jpeg', 'png', 'webp', 'avif', 'gif']);

/**
 * Upload de imagens do painel. O arquivo enviado NUNCA é gravado como veio:
 * o formato é detectado pelo conteúdo (não pelo nome nem pelo Content-Type),
 * a orientação EXIF é aplicada, a imagem é redimensionada e recodificada em
 * WebP. O `sharp` descarta todos os metadados por padrão — inclusive GPS —, o
 * que evita expor a localização de quem aparece ou fotografou a cena.
 */
@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  async upload(file: Express.Multer.File | undefined, createdById: string) {
    if (!file?.buffer?.length) throw new BadRequestException('Envie um arquivo de imagem no campo "file".');
    if (file.size > MAX_UPLOAD_BYTES) throw new PayloadTooLargeException('A imagem deve ter no máximo 8 MB.');

    let format: string | undefined;
    try {
      format = (await sharp(file.buffer, { limitInputPixels: MAX_INPUT_PIXELS }).metadata()).format;
    } catch {
      throw new BadRequestException('O arquivo enviado não é uma imagem válida.');
    }
    if (!format || !ACCEPTED_FORMATS.has(format)) {
      throw new BadRequestException('Formato não suportado. Use JPEG, PNG, WebP, AVIF ou GIF.');
    }

    const { data, info } = await sharp(file.buffer, { limitInputPixels: MAX_INPUT_PIXELS, animated: false })
      .rotate()
      .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });

    const asset = await this.prisma.mediaAsset.create({
      data: { mimeType: 'image/webp', data, width: info.width, height: info.height, sizeBytes: info.size, createdById },
      select: { id: true, width: true, height: true, sizeBytes: true, mimeType: true },
    });
    return asset;
  }

  async findBinary(id: string) {
    const asset = await this.prisma.mediaAsset.findUnique({ where: { id }, select: { data: true, mimeType: true } });
    if (!asset) throw new NotFoundException('Imagem não encontrada.');
    return asset;
  }
}
