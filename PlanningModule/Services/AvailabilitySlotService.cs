using System;
using System.ComponentModel;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using PlanningModule.Domain;

namespace PlanningModule.Services;

public class AvailabilitySlotService : IAvailabilitySlotService{
    private readonly IHttpClientFactory _httpClientFactory;

    public AvailabilitySlotService(IHttpClientFactory httpClientFactory){
        _httpClientFactory = httpClientFactory;
    }

        public async Task<List<AvailabilitySlot>?> GetBySurgeryRoomIdAsync(int id)
        {
            var client = _httpClientFactory.CreateClient("WebServer");
        
            var response = await client.GetAsync($"/api/v1/slot/surgeryRoom/{id}");
        
            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<List<AvailabilitySlot>>();
                return result;
            }

            return null;
        }
}