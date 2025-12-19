namespace ReactFinalProject.Services.Abstractions
{
    public interface IImageService
    {
        Task<string> UploadImageAsync(IFormFile file, string folder);
        Task<bool> DeleteImageAsync(string imagePath);
    }
}
