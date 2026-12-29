import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

interface ValorantAgent {
  uuid: string;
  displayName: string;
  isPlayableCharacter: boolean;
}

interface AgentsResponse {
  data: ValorantAgent[];
}

@Component({
  selector: 'app-agents',
  styleUrl: './agents.css',
  templateUrl: './agents.html',
})
export class Agents implements OnInit {
  http = inject(HttpClient);

  agents = signal<ValorantAgent[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.http.get<AgentsResponse>('https://valorant-api.com/v1/agents').subscribe({
      next: (response) => {
        this.agents.set(response.data.filter((agent) => agent.isPlayableCharacter));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load agents. Please try again later.');
        this.loading.set(false);
      },
    });
  }
}
