import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { StreamService } from "../../../services/stream.service";
import { Stream } from "../../../models/Stream";

@Component({
  standalone: false,
  selector: 'app-stream-list',
  templateUrl: './stream-list.component.html',
  styleUrls: ['./stream-list.component.css']
})
export class StreamListComponent implements OnInit {
  streams:Stream[];

  constructor(public streamService:StreamService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.streamService.getStreams().subscribe(streams => {
      this.streams = streams;
      this.cdr.markForCheck();
      //console.log(this.streams);
    });
  }


  onDeleteClick(key:string) {
    if(confirm("Are you sure you want to delete this saved Stream?")) {
      this.streamService.deleteStream(key);
    } 
  }

}
