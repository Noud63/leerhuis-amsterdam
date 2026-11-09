export const dayAndDates = ({itemDate, isDate}) => {
    return (
<>
    {itemDate?.day && <span>{itemDate.day}:</span>}
                    {itemDate?.dates.map((date, index) => (
                      <span key={index}>
                        {isDate ? (
                          <span>
                            {new Date(date).toLocaleDateString("nl-NL", {
                              month: "long",
                              day: "numeric",
                            })}
                            {index < itemDate.dates.length - 1 && ","}
                          </span>
                        ) : (
                          <span>{date}</span>
                        )}
                      </span>
                    ))}
    </>
    ) 
    
    
}