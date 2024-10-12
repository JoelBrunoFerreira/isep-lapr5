namespace WebServer.Domain.Patients;
using WebServer.Domain.Shared;

public class MedicalRecordNumber : EntityId
{
    public MedicalRecordNumber(int value) : base(value)
    {

    }
    public MedicalRecordNumber(String value) : base(value)
    {

    }

    override
    protected Object createFromString(string text)
    {
        return Int32.Parse(text);
    }

public int AsInt(){
    return (int)base.ObjValue;
}
    override
    public string AsString()
    {
        int obj = (int)base.ObjValue;
        return obj.ToString();
    }
}