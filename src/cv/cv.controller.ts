import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CvService } from './cv.service';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { RequestWithUser } from '../common/types/request-with-user';

// Every Cv route requires a connected user (TP2 slide 11: "Protéger les
// fonctionnalités qui doivent être accessible uniquement pour les
// personnes connectées"); who sees/can touch which Cv is then refined
// inside CvService (ownership for regular users, everything for admins).
@UseGuards(JwtAuthGuard)
@Controller('cv')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Post()
  create(@Body() createCvDto: CreateCvDto, @Req() req: RequestWithUser) {
    return this.cvService.create(createCvDto, req.user!.userId);
  }

  @Get()
  findAll(@Req() req: RequestWithUser) {
    return this.cvService.findAll(req.user!);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: RequestWithUser) {
    return this.cvService.findOne(id, req.user!);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCvDto: UpdateCvDto,
    @Req() req: RequestWithUser,
  ) {
    return this.cvService.update(id, updateCvDto, req.user!);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: RequestWithUser) {
    return this.cvService.remove(id, req.user!);
  }
}
