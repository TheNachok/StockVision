import {Config} from '@remotion/cli/config';

// Codec y calidad del render final.
Config.setVideoImageFormat('jpeg');
Config.setCodec('h264');
Config.setOverwriteOutput(true);
// El animatic tiene mucho negro y color solido: subir un poco la calidad JPEG
// de los frames evita banding en los planos oscuros.
Config.setJpegQuality(90);
