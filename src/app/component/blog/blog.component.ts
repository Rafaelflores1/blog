import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Noticia {
  titulo: string;
  imagen: string;
  texto: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  imports: [FormsModule],
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent {
  noticias: Noticia[] = [
    {
      titulo: 'Primera noticia',
      imagen: 'https://picsum.photos/600/300?random=1',
      texto: 'Este es el texto de la primera noticia.',
      fecha: '01/01/2026',
    },
    {
      titulo: 'Segunda noticia',
      imagen: 'https://picsum.photos/600/300?random=2',
      texto: 'Este es el texto de la segunda noticia.',
      fecha: '10/02/2026',
    },
  ];

  nuevaNoticia: Noticia = {titulo: '',imagen: '',texto: '',fecha: '',};

  error: string = '';

  agregarNoticia() {
    if (!this.nuevaNoticia.titulo.trim() ||!this.nuevaNoticia.imagen.trim() ||!this.nuevaNoticia.texto.trim() ||!this.nuevaNoticia.fecha.trim()) {
      this.error = 'Todos los campos son obligatorios';
      return;
    }

    this.noticias.push({ ...this.nuevaNoticia });

    this.nuevaNoticia = {titulo: '',imagen: '',texto: '',fecha: '',};

    this.error = '';
  }
}
